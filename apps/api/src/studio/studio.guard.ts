import {
  type CanActivate, type ExecutionContext, ForbiddenException, Inject, Injectable, SetMetadata, UnauthorizedException, createParamDecorator,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import type { Request } from "express";
import { ENV, type Env } from "../config/env.js";
import { AuthService, sessionCookie, type StudioContext } from "./auth.service.js";
import { MFA_REQUIRED, can, type Permission } from "./rbac.js";

export const PERMISSIONS_KEY = "hlj:permissions";
export const PUBLIC_KEY = "hlj:studio-public";

/** Every listed permission is required. Permissions in MFA_REQUIRED also require an enrolled second factor. */
export const Permissions = (...perms: Permission[]) => SetMetadata(PERMISSIONS_KEY, perms);
/** Studio route reachable without a session (login only). CSRF checks still apply. */
export const StudioPublic = () => SetMetadata(PUBLIC_KEY, true);

export type StudioRequest = Request & { studio?: StudioContext };

export const Ctx = createParamDecorator((_: unknown, host: ExecutionContext): StudioContext => {
  const req = host.switchToHttp().getRequest<StudioRequest>();
  if (!req.studio) throw new UnauthorizedException({ error: "unauthenticated" });
  return req.studio;
});

export function readCookie(header: string | undefined, name: string): string | undefined {
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i).trim() === name) {
      try {
        return decodeURIComponent(part.slice(i + 1).trim());
      } catch {
        return undefined; // malformed escape: treat as no cookie
      }
    }
  }
  return undefined;
}

const SAFE = new Set(["GET", "HEAD", "OPTIONS"]);

/**
 * Studio guard, in order:
 *  1. CSRF: state-changing requests must carry the custom header (unforgeable cross-site without CORS)
 *     and, when the browser sends one, an Origin from the Studio allow-list.
 *  2. Session: resolves the HttpOnly session cookie.
 *  3. RBAC: every required permission; privileged permissions demand TOTP enrolment.
 */
@Injectable()
export class StudioGuard implements CanActivate {
  private readonly origins: Set<string>;
  private readonly cookie: string;
  constructor(
    @Inject(Reflector) private readonly reflector: Reflector,
    @Inject(AuthService) private readonly auth: AuthService,
    @Inject(ENV) env: Env,
  ) {
    this.cookie = sessionCookie(env);
    this.origins = new Set((env.STUDIO_ORIGINS.length ? env.STUDIO_ORIGINS : env.CORS_ORIGINS).map((o) => new URL(o).origin));
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<StudioRequest>();
    if (!SAFE.has(req.method)) {
      if (req.get("x-hlj-studio") !== "1") throw new ForbiddenException({ error: "csrf_rejected" });
      const origin = req.get("origin");
      if (origin && !this.origins.has(origin)) throw new ForbiddenException({ error: "csrf_rejected" });
    }
    const targets = [context.getHandler(), context.getClass()];
    const ctx = await this.auth.resolve(readCookie(req.get("cookie"), this.cookie));
    if (ctx) req.studio = ctx;
    if (this.reflector.getAllAndOverride<boolean>(PUBLIC_KEY, targets)) return true;
    if (!ctx) throw new UnauthorizedException({ error: "unauthenticated" });
    const perms = this.reflector.getAllAndOverride<Permission[]>(PERMISSIONS_KEY, targets) ?? [];
    for (const p of perms) {
      if (!can(ctx.user.roles, p)) throw new ForbiddenException({ error: "forbidden", permission: p });
      if (MFA_REQUIRED.has(p) && !ctx.user.mfa) throw new ForbiddenException({ error: "mfa_enrolment_required", permission: p });
    }
    return true;
  }
}
