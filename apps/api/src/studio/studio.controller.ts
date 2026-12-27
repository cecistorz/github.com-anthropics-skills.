import { Body, Controller, Delete, Get, HttpCode, Inject, Param, Patch, Post, Put, Query, Req, Res, UseGuards } from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import { PlateMotif, PlateTone } from "@hlj/content";
import type { Request, Response } from "express";
import { z } from "zod";
import { Slug, parseInput } from "../common/validation.js";
import { ENV, type Env } from "../config/env.js";
import { ROLES } from "../database/schema.js";
import { StudioArticlesService } from "./articles.service.js";
import { AuditService } from "./audit.service.js";
import { AuthService, BROWSER_COOKIE_MS, SESSION_ABSOLUTE_MS, credentialThrottle, sessionCookie, type StudioContext, publicUser } from "./auth.service.js";
import { FrontPageService, SLOTS } from "./frontpage.service.js";
import { Ctx, Permissions, StudioGuard, StudioPublic, type StudioRequest, readCookie } from "./studio.guard.js";
import { UsersService } from "./users.service.js";
import { ACTIONS, STATUSES } from "./workflow.js";

/* ---------- Input schemas (strict: unknown keys are rejected) ---------- */

const Text = (max: number) => z.string().max(max);
const L10n = (max: number) => z.object({ pt: Text(max), en: Text(max) }).strict();
const RequiredL10n = (max: number) => z.object({ pt: Text(max).trim().min(1), en: Text(max).trim().min(1) }).strict();
const Id = z.uuid();

const Login = z.object({ email: z.email().max(254), password: z.string().min(1).max(256), totp: z.string().regex(/^\d{6}$/).optional() }).strict();
const Totp = z.object({ code: z.string().regex(/^\d{6}$/) }).strict();
const Reauth = z.object({ password: z.string().min(1).max(256) }).strict();
const PasswordChange = z.object({ current: z.string().min(1).max(256), next: z.string().min(1).max(256) }).strict();

const ArticleFields = {
  slug: Slug,
  section: Slug,
  template: z.enum(["feature", "longform", "opinion"]),
  access: z.enum(["open", "members"]),
  title: L10n(240),
  dek: L10n(600),
  byline: L10n(160),
  body: L10n(120_000),
  plate: z.object({ motif: PlateMotif, tone: PlateTone, caption: L10n(240) }).strict(),
  tags: z.array(z.string().regex(/^[a-z0-9-]{1,40}$/)).max(12),
};
const ArticleCreate = z.object(ArticleFields).strict();
const ArticleUpdate = z
  .object({
    ...Object.fromEntries(Object.entries(ArticleFields).map(([k, v]) => [k, v.optional()])) as { [K in keyof typeof ArticleFields]: z.ZodOptional<(typeof ArticleFields)[K]> },
    expectedVersion: z.number().int().positive(),
    revision: z.object({ kind: z.enum(["updated", "correction"]), note: RequiredL10n(600) }).strict().optional(),
  })
  .strict();
const Transition = z
  .object({ action: z.enum(ACTIONS), expectedVersion: z.number().int().positive(), note: L10n(600).optional(), publishAt: z.iso.datetime({ offset: true }).optional() })
  .strict();
const ArticleList = z
  .object({
    status: z.enum(STATUSES).optional(),
    section: Slug.optional(),
    q: z.string().trim().min(1).max(120).optional(),
    mine: z.enum(["1", "0"]).transform((v) => v === "1").optional(),
    limit: z.coerce.number().int().min(1).max(100).default(25),
    offset: z.coerce.number().int().min(0).max(100_000).default(0),
  })
  .strict();
const FrontPage = z.object(Object.fromEntries(SLOTS.map((s) => [s, Slug.nullable().optional()]))).strict();
const RoleList = z.array(z.enum(ROLES)).min(1).max(ROLES.length);
const UserCreate = z.object({ email: z.email().max(254), displayName: z.string().trim().min(2).max(80), roles: RoleList, password: z.string().min(1).max(256) }).strict();
const UserUpdate = z
  .object({ displayName: z.string().trim().min(2).max(80).optional(), roles: RoleList.optional(), disabled: z.boolean().optional(), unlock: z.literal(true).optional(), resetMfa: z.literal(true).optional() })
  .strict();
const AuditQuery = z.object({ limit: z.coerce.number().int().min(1).max(200).default(50), before: z.coerce.number().int().positive().optional() }).strict();

/* ---------- Controllers ---------- */

@Controller("studio/auth")
@UseGuards(StudioGuard)
export class StudioAuthController {
  private readonly secure: boolean;
  private readonly name: string;
  constructor(@Inject(AuthService) private readonly auth: AuthService, @Inject(ENV) env: Env) {
    this.secure = env.NODE_ENV === "production";
    this.name = sessionCookie(env);
  }

  private cookie(res: Response, name: string, value: string, maxAge: number) {
    res.cookie(name, value, { httpOnly: true, secure: this.secure, sameSite: "strict", path: "/", maxAge });
  }

  @Post("login")
  @StudioPublic()
  @HttpCode(200)
  @Throttle({ default: { limit: () => credentialThrottle.limit, ttl: credentialThrottle.ttl } })
  async login(@Body() body: unknown, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const { token, browser, user } = await this.auth.login(parseInput(Login, body), req.get("user-agent"), (name) => readCookie(req.get("cookie"), name));
    this.cookie(res, this.name, token, SESSION_ABSOLUTE_MS);
    if (browser) this.cookie(res, browser.name, browser.value, BROWSER_COOKIE_MS);
    return { user };
  }

  @Post("logout")
  @HttpCode(204)
  async logout(@Ctx() ctx: StudioContext, @Res({ passthrough: true }) res: Response) {
    await this.auth.logout(ctx);
    res.clearCookie(this.name, { httpOnly: true, secure: this.secure, sameSite: "strict", path: "/" });
  }

  /** Session probe for the Studio shell: 200 with `user: null` when signed out (no noisy 401). */
  @Get("session")
  @StudioPublic()
  session(@Req() req: StudioRequest) {
    return { user: req.studio ? publicUser(req.studio.user) : null };
  }

  @Get("me")
  me(@Ctx() ctx: StudioContext) {
    return { user: publicUser(ctx.user) };
  }

  @Get("sessions")
  sessions(@Ctx() ctx: StudioContext) {
    return this.auth.listSessions(ctx);
  }

  @Delete("sessions/:handle")
  revoke(@Ctx() ctx: StudioContext, @Param("handle") handle: string) {
    return this.auth.revokeSession(ctx, handle);
  }

  @Post("sessions/revoke-others")
  @HttpCode(200)
  revokeOthers(@Ctx() ctx: StudioContext) {
    return this.auth.revokeAllOthers(ctx);
  }

  @Post("totp/setup")
  @HttpCode(200)
  @Throttle({ default: { limit: () => credentialThrottle.limit, ttl: credentialThrottle.ttl } })
  totpSetup(@Ctx() ctx: StudioContext, @Body() body: unknown) {
    return this.auth.totpSetup(ctx, parseInput(Reauth, body).password);
  }

  @Post("totp/enable")
  @HttpCode(200)
  @Throttle({ default: { limit: () => credentialThrottle.limit, ttl: credentialThrottle.ttl } })
  totpEnable(@Ctx() ctx: StudioContext, @Body() body: unknown) {
    return this.auth.totpEnable(ctx, parseInput(Totp, body).code);
  }

  @Post("password")
  @HttpCode(200)
  @Throttle({ default: { limit: () => credentialThrottle.limit, ttl: credentialThrottle.ttl } })
  async password(@Ctx() ctx: StudioContext, @Body() body: unknown, @Res({ passthrough: true }) res: Response) {
    const { current, next } = parseInput(PasswordChange, body);
    const result = await this.auth.changePassword(ctx, current, next);
    const browser = await this.auth.currentBrowser(ctx);
    if (browser) this.cookie(res, browser.name, browser.value, BROWSER_COOKIE_MS);
    return result;
  }
}

@Controller("studio")
@UseGuards(StudioGuard)
export class StudioController {
  constructor(
    @Inject(StudioArticlesService) private readonly articles: StudioArticlesService,
    @Inject(FrontPageService) private readonly frontPage: FrontPageService,
    @Inject(UsersService) private readonly users: UsersService,
    @Inject(AuditService) private readonly audit: AuditService,
  ) {}

  @Get("overview")
  @Permissions("article.create")
  overview() {
    return this.articles.stats();
  }

  @Get("articles")
  @Permissions("article.create")
  list(@Ctx() ctx: StudioContext, @Query() query: unknown) {
    return this.articles.list(parseInput(ArticleList, query), ctx);
  }

  @Post("articles")
  @Permissions("article.create")
  create(@Ctx() ctx: StudioContext, @Body() body: unknown) {
    return this.articles.create(parseInput(ArticleCreate, body), ctx);
  }

  @Get("articles/:id")
  @Permissions("article.create")
  get(@Param("id") id: string) {
    return this.articles.get(parseInput(Id, id));
  }

  @Patch("articles/:id")
  @Permissions("article.create")
  update(@Ctx() ctx: StudioContext, @Param("id") id: string, @Body() body: unknown) {
    return this.articles.update(parseInput(Id, id), parseInput(ArticleUpdate, body), ctx);
  }

  @Post("articles/:id/transitions")
  @HttpCode(200)
  @Permissions("article.create")
  transition(@Ctx() ctx: StudioContext, @Param("id") id: string, @Body() body: unknown) {
    return this.articles.transition(parseInput(Id, id), parseInput(Transition, body), ctx);
  }

  @Get("articles/:id/versions")
  @Permissions("article.create")
  versions(@Param("id") id: string) {
    return this.articles.versions(parseInput(Id, id));
  }

  @Get("articles/:id/versions/:version")
  @Permissions("article.create")
  version(@Param("id") id: string, @Param("version") version: string) {
    return this.articles.version(parseInput(Id, id), parseInput(z.coerce.number().int().positive(), version));
  }

  @Get("front-page")
  @Permissions("article.create")
  getFrontPage() {
    return this.frontPage.get();
  }

  @Put("front-page")
  @Permissions("frontpage.curate")
  setFrontPage(@Ctx() ctx: StudioContext, @Body() body: unknown) {
    return this.frontPage.set(parseInput(FrontPage, body), ctx);
  }

  @Get("users")
  @Permissions("users.manage")
  listUsers() {
    return this.users.list();
  }

  @Post("users")
  @Permissions("users.manage")
  createUser(@Ctx() ctx: StudioContext, @Body() body: unknown) {
    return this.users.create(parseInput(UserCreate, body), ctx);
  }

  @Patch("users/:id")
  @Permissions("users.manage")
  updateUser(@Ctx() ctx: StudioContext, @Param("id") id: string, @Body() body: unknown) {
    return this.users.update(parseInput(Id, id), parseInput(UserUpdate, body), ctx);
  }

  @Get("audit")
  @Permissions("audit.read")
  auditLog(@Query() query: unknown) {
    const q = parseInput(AuditQuery, query);
    return this.audit.list(q.limit, q.before);
  }
}
