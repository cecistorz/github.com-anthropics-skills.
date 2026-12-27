import { BadRequestException, ForbiddenException, Inject, Injectable, Logger, ServiceUnavailableException, UnauthorizedException } from "@nestjs/common";
import { and, desc, eq, gt, isNull, lt, lte, or, sql } from "drizzle-orm";
import { ENV, type Env } from "../config/env.js";
import { DB, type Database } from "../database/database.module.js";
import { sessions, users, type Role } from "../database/schema.js";
import { MAILER, type Mailer } from "../newsletter/mailer.js";
import { AuditService } from "./audit.service.js";
import {
  DUMMY_HASH, browserMark, decryptSecret, encryptSecret, hashPassword, needsRehash, newTotpSecret, passwordProblems, randomToken, sha256, verifyPassword, verifyTotp,
} from "./crypto.js";
import { permissionsOf } from "./rbac.js";

/** `__Host-` makes browsers insist on Secure, Path=/ and no Domain, so a sibling subdomain cannot plant a session. */
export const sessionCookie = (env: Pick<Env, "NODE_ENV">) => (env.NODE_ENV === "production" ? "__Host-hlj_studio" : "hlj_studio");
/** One cookie per person: colleagues who share a browser do not erase each other's mark. */
export const BROWSER_COOKIE_MS = 365 * 24 * 60 * 60 * 1000;
export const SESSION_ABSOLUTE_MS = 12 * 60 * 60 * 1000;
export const SESSION_IDLE_MS = 2 * 60 * 60 * 1000;
const MAX_FAILURES = 5;
/** Credential-endpoint throttle, resolved per request from configuration (see StudioAuthController). */
export const credentialThrottle = { limit: 10, ttl: 60_000 };
const LOCK_MS = 15 * 60 * 1000;
/** Ended sessions are kept briefly for incident review, then erased. */
const SESSION_RETENTION_MS = 30 * 24 * 60 * 60 * 1000;

export type StudioUser = { id: string; email: string; displayName: string; roles: Role[]; mfa: boolean; passwordChangedAt: Date };
export type StudioContext = { user: StudioUser; sessionId: string };

export const publicUser = (u: StudioUser) => ({ id: u.id, email: u.email, displayName: u.displayName, roles: u.roles, mfa: u.mfa, permissions: permissionsOf(u.roles) });

/** Static text only: `notify` puts it in HTML as is. */
type Notice = { subject: string; paragraphs: string[] };
const ACCOUNT_LOCKED: Notice = {
  subject: "Studio: conta bloqueada por senhas erradas",
  paragraphs: [`Uma conta do Studio foi bloqueada por 15 minutos depois de ${MAX_FAILURES} senhas erradas. Se não foi alguém da redação, veja a auditoria no Studio e siga o plano em docs/incident-response.md.`],
};
const NEW_BROWSER: Notice = {
  subject: "Studio: entrada em um navegador novo / sign-in from a new browser",
  paragraphs: [
    "Sua conta do Studio foi aberta em um navegador que ainda não conhecíamos. Se foi você, está tudo certo. Se não foi, entre em Minha conta, troque a senha e encerre as outras sessões.",
    "Your Studio account was opened in a browser we did not know yet. If it was you, all is well. If not, go to My account, change your password and end the other sessions.",
  ],
};
const PASSWORD_CHANGED: Notice = {
  subject: "Studio: sua senha foi trocada / your password was changed",
  paragraphs: [
    "A senha da sua conta do Studio foi trocada, e as outras sessões foram encerradas. Se não foi você, avise agora quem administra o Studio.",
    "The password of your Studio account was changed, and the other sessions were ended. If it was not you, tell whoever runs the Studio now.",
  ],
};

/** Generic failure: never reveals whether the account exists, is locked or the password was wrong. */
const invalid = () => new UnauthorizedException({ error: "invalid_credentials" });

@Injectable()
export class AuthService {
  private readonly logger = new Logger("StudioAuth");
  constructor(
    @Inject(DB) private readonly db: Database,
    @Inject(ENV) private readonly env: Env,
    @Inject(AuditService) private readonly audit: AuditService,
    @Inject(MAILER) private readonly mailer: Mailer,
  ) {
    credentialThrottle.limit = env.STUDIO_LOGIN_RATE_PER_MINUTE;
  }

  async login(input: { email: string; password: string; totp?: string }, userAgent: string | undefined, cookie: (name: string) => string | undefined) {
    const email = input.email.trim().toLowerCase();
    const [user] = await this.db.select().from(users).where(eq(users.email, email)).limit(1);
    if (!user || user.disabledAt) {
      await verifyPassword(input.password, DUMMY_HASH); // equalise timing
      this.logger.warn({ msg: "security_event", kind: "login_unknown_or_disabled" }); // no e-mail: it may be a typo of a real one
      throw invalid();
    }
    if (user.lockedUntil && user.lockedUntil > new Date()) {
      await verifyPassword(input.password, DUMMY_HASH);
      await this.audit.record({ actorId: user.id, action: "auth.locked_attempt", targetType: "user", targetId: user.id });
      throw invalid();
    }
    if (!(await verifyPassword(input.password, user.passwordHash))) {
      await this.registerFailure(user.id);
      throw invalid();
    }
    if (user.totpEnabled) {
      if (!input.totp) throw new UnauthorizedException({ error: "mfa_required" });
      const step = verifyTotp(this.totpSecret(user.totpSecretEnc!), input.totp);
      if (step === null || step <= user.totpLastStep) {
        await this.registerFailure(user.id);
        throw new UnauthorizedException({ error: "invalid_mfa_code" });
      }
      // Claims the step in one statement: of several simultaneous requests with one code, a single one wins.
      const [claimed] = await this.db.update(users).set({ totpLastStep: step }).where(and(eq(users.id, user.id), lt(users.totpLastStep, step))).returning({ id: users.id });
      if (!claimed) throw new UnauthorizedException({ error: "invalid_mfa_code" });
    }
    // Re-checked in the write itself: an account locked while this password was being verified stays locked.
    const [opened] = await this.db
      .update(users)
      .set({ failedAttempts: 0, lockedUntil: null, lastLoginAt: new Date() })
      .where(and(eq(users.id, user.id), or(isNull(users.lockedUntil), lte(users.lockedUntil, sql`now()`))))
      .returning({ id: users.id });
    if (!opened) throw invalid();
    await this.db.delete(sessions).where(lt(sessions.expiresAt, new Date(Date.now() - SESSION_RETENTION_MS)));
    // Transparent upgrade: legacy scrypt (or older Argon2 parameters) becomes current Argon2id, only if unchanged meanwhile.
    const rehash = needsRehash(user.passwordHash) ? await hashPassword(input.password) : null;
    if (rehash) await this.db.update(users).set({ passwordHash: rehash }).where(and(eq(users.id, user.id), eq(users.passwordHash, user.passwordHash)));
    const token = randomToken(32);
    const id = sha256(token);
    await this.db.insert(sessions).values({ id, userId: user.id, userAgent: userAgent?.slice(0, 160) ?? null, expiresAt: new Date(Date.now() + SESSION_ABSOLUTE_MS) });
    const browser = this.browserCookie(user);
    const newBrowser = Boolean(browser && user.lastLoginAt && cookie(browser.name) !== browser.value);
    await this.audit.record({ actorId: user.id, action: "auth.login", targetType: "user", targetId: user.id, detail: { mfa: user.totpEnabled, newBrowser } });
    if (newBrowser) void this.notify(user.email, NEW_BROWSER);
    return { token, browser, user: publicUser({ id: user.id, email: user.email, displayName: user.displayName, roles: user.roles, mfa: user.totpEnabled, passwordChangedAt: user.passwordChangedAt }) };
  }

  /** Null without STUDIO_SECRET_KEY, which only production requires. */
  private browserCookie(user: { id: string; passwordChangedAt: Date }) {
    if (!this.env.STUDIO_SECRET_KEY) return null;
    return { name: `${sessionCookie(this.env)}_browser_${sha256(user.id).slice(0, 8)}`, value: browserMark(user.id, user.passwordChangedAt, this.env.STUDIO_SECRET_KEY) };
  }

  async currentBrowser(ctx: StudioContext) {
    const [row] = await this.db.select({ id: users.id, passwordChangedAt: users.passwordChangedAt }).from(users).where(eq(users.id, ctx.user.id)).limit(1);
    return row ? this.browserCookie(row) : null;
  }

  /** Counts in the database, not from a value read earlier: parallel guesses cannot share one attempt. */
  private async registerFailure(userId: string) {
    const reached = sql`${users.failedAttempts} + 1 >= ${MAX_FAILURES}`;
    const until = new Date(Date.now() + LOCK_MS).toISOString();
    const [row] = await this.db
      .update(users)
      .set({
        failedAttempts: sql`case when ${reached} then 0 else ${users.failedAttempts} + 1 end`,
        lockedUntil: sql`case when ${reached} then ${until}::timestamptz else ${users.lockedUntil} end`,
      })
      .where(eq(users.id, userId))
      .returning({ failedAttempts: users.failedAttempts });
    const lock = row?.failedAttempts === 0;
    this.logger.warn({ msg: "security_event", kind: lock ? "account_locked" : "login_failed", userId });
    await this.audit.record({ actorId: userId, action: lock ? "auth.locked" : "auth.failed", targetType: "user", targetId: userId });
    if (lock && this.env.SECURITY_ALERT_EMAIL) void this.notify(this.env.SECURITY_ALERT_EMAIL, ACCOUNT_LOCKED);
  }

  /** Never awaited by a request: a slow mail server must not reveal what happened to the account. */
  private async notify(to: string, { subject, paragraphs }: Notice) {
    if (!this.mailer.configured) return;
    try {
      await this.mailer.send({ to, subject, text: paragraphs.join("\n\n"), html: paragraphs.map((p) => `<p>${p}</p>`).join("") });
    } catch (err) {
      this.logger.warn({ msg: "alert_send_failed", error: err instanceof Error ? err.message : String(err) });
    }
  }

  /** Resolves a session token to its user, enforcing absolute and idle expiry. */
  async resolve(token: string | undefined): Promise<StudioContext | null> {
    if (!token || token.length > 100) return null;
    const id = sha256(token);
    const [row] = await this.db
      .select({ s: sessions, u: users })
      .from(sessions)
      .innerJoin(users, eq(users.id, sessions.userId))
      .where(and(eq(sessions.id, id), isNull(sessions.revokedAt), gt(sessions.expiresAt, sql`now()`), isNull(users.disabledAt)))
      .limit(1);
    if (!row) return null;
    const now = Date.now();
    if (now - row.s.lastSeenAt.getTime() > SESSION_IDLE_MS || row.s.createdAt < row.u.passwordChangedAt) {
      await this.db.update(sessions).set({ revokedAt: new Date() }).where(eq(sessions.id, id));
      return null;
    }
    if (now - row.s.lastSeenAt.getTime() > 60_000) {
      await this.db.update(sessions).set({ lastSeenAt: new Date() }).where(eq(sessions.id, id));
    }
    return {
      sessionId: id,
      user: { id: row.u.id, email: row.u.email, displayName: row.u.displayName, roles: row.u.roles, mfa: row.u.totpEnabled, passwordChangedAt: row.u.passwordChangedAt },
    };
  }

  async logout(ctx: StudioContext) {
    await this.db.update(sessions).set({ revokedAt: new Date() }).where(eq(sessions.id, ctx.sessionId));
    await this.audit.record({ actorId: ctx.user.id, action: "auth.logout", targetType: "user", targetId: ctx.user.id });
  }

  async listSessions(ctx: StudioContext) {
    const rows = await this.db
      .select({ id: sessions.id, userAgent: sessions.userAgent, createdAt: sessions.createdAt, lastSeenAt: sessions.lastSeenAt })
      .from(sessions)
      .where(and(eq(sessions.userId, ctx.user.id), isNull(sessions.revokedAt), gt(sessions.expiresAt, sql`now()`)))
      .orderBy(desc(sessions.lastSeenAt));
    // Expose a short, non-reversible handle — never the session id itself.
    return rows.map((r) => ({ handle: r.id.slice(0, 12), current: r.id === ctx.sessionId, userAgent: r.userAgent, createdAt: r.createdAt.toISOString(), lastSeenAt: r.lastSeenAt.toISOString() }));
  }

  async revokeSession(ctx: StudioContext, handle: string) {
    if (!/^[0-9a-f]{12}$/.test(handle)) throw new ForbiddenException({ error: "invalid_handle" });
    const res = await this.db
      .update(sessions)
      .set({ revokedAt: new Date() })
      .where(and(eq(sessions.userId, ctx.user.id), sql`left(${sessions.id}, 12) = ${handle}`, isNull(sessions.revokedAt)))
      .returning({ id: sessions.id });
    await this.audit.record({ actorId: ctx.user.id, action: "auth.session_revoked", targetType: "user", targetId: ctx.user.id, detail: { count: res.length } });
    return { revoked: res.length };
  }

  async revokeAllOthers(ctx: StudioContext) {
    const res = await this.db
      .update(sessions)
      .set({ revokedAt: new Date() })
      .where(and(eq(sessions.userId, ctx.user.id), isNull(sessions.revokedAt), sql`${sessions.id} <> ${ctx.sessionId}`))
      .returning({ id: sessions.id });
    await this.audit.record({ actorId: ctx.user.id, action: "auth.sessions_revoked_all", targetType: "user", targetId: ctx.user.id, detail: { count: res.length } });
    return { revoked: res.length };
  }

  /* ---------- TOTP enrolment ---------- */

  private key(): string {
    if (!this.env.STUDIO_SECRET_KEY) throw new ServiceUnavailableException({ error: "mfa_unavailable", message: "STUDIO_SECRET_KEY is not configured" });
    return this.env.STUDIO_SECRET_KEY;
  }
  private totpSecret(enc: string) {
    return decryptSecret(enc, this.key());
  }

  /** Sensitive changes ask for the password again: an open session alone is not enough. */
  private async confirmPassword(ctx: StudioContext, password: string) {
    const [u] = await this.db.select().from(users).where(eq(users.id, ctx.user.id)).limit(1);
    if (!u || !(await verifyPassword(password, u.passwordHash))) {
      await this.audit.record({ actorId: ctx.user.id, action: "auth.reauth_failed", targetType: "user", targetId: ctx.user.id });
      // 403, not 401: the session is still valid, only this confirmation failed.
      throw new ForbiddenException({ error: "wrong_password" });
    }
    return u;
  }

  async totpSetup(ctx: StudioContext, password: string) {
    if (ctx.user.mfa) throw new ForbiddenException({ error: "mfa_already_enabled" });
    await this.confirmPassword(ctx, password);
    const secret = newTotpSecret();
    await this.db.update(users).set({ totpSecretEnc: encryptSecret(secret, this.key()) }).where(eq(users.id, ctx.user.id));
    const label = encodeURIComponent(`High Luxury Journal:${ctx.user.email}`);
    return { secret, otpauthUri: `otpauth://totp/${label}?secret=${secret}&issuer=${encodeURIComponent("High Luxury Journal")}&algorithm=SHA1&digits=6&period=30` };
  }

  async totpEnable(ctx: StudioContext, code: string) {
    const [u] = await this.db.select().from(users).where(eq(users.id, ctx.user.id)).limit(1);
    if (!u?.totpSecretEnc || u.totpEnabled) throw new ForbiddenException({ error: "mfa_setup_required" });
    const step = verifyTotp(this.totpSecret(u.totpSecretEnc), code);
    if (step === null) throw new UnauthorizedException({ error: "invalid_mfa_code" });
    await this.db.update(users).set({ totpEnabled: true, totpLastStep: step }).where(eq(users.id, u.id));
    await this.audit.record({ actorId: u.id, action: "auth.mfa_enabled", targetType: "user", targetId: u.id });
    return { mfa: true };
  }

  async changePassword(ctx: StudioContext, current: string, next: string) {
    const u = await this.confirmPassword(ctx, current);
    const problem = passwordProblems(next, u.email);
    if (problem) throw new BadRequestException({ error: "weak_password", message: problem });
    const now = new Date();
    await this.db.update(users).set({ passwordHash: await hashPassword(next), passwordChangedAt: now }).where(eq(users.id, u.id));
    // Every other session is invalidated by passwordChangedAt; keep the current one alive.
    await this.db.update(sessions).set({ createdAt: new Date(now.getTime() + 1) }).where(eq(sessions.id, ctx.sessionId));
    await this.audit.record({ actorId: u.id, action: "auth.password_changed", targetType: "user", targetId: u.id });
    this.logger.log({ msg: "password_changed", userId: u.id });
    void this.notify(u.email, PASSWORD_CHANGED);
    return { ok: true };
  }
}
