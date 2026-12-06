import { BadRequestException, ConflictException, ForbiddenException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import { asc, eq, sql } from "drizzle-orm";
import { DB, type Database } from "../database/database.module.js";
import { sessions, users, type Role } from "../database/schema.js";
import { AuditService } from "./audit.service.js";
import type { StudioContext } from "./auth.service.js";
import { hashPassword, passwordProblems } from "./crypto.js";

const columns = {
  id: users.id, email: users.email, displayName: users.displayName, roles: users.roles, mfa: users.totpEnabled,
  disabledAt: users.disabledAt, lastLoginAt: users.lastLoginAt, createdAt: users.createdAt, lockedUntil: users.lockedUntil,
};

type Listed = { id: string; email: string; displayName: string; roles: Role[]; mfa: boolean; disabledAt: Date | null; lastLoginAt: Date | null; createdAt: Date; lockedUntil: Date | null };
const view = (u: Listed) => ({
  ...u,
  disabledAt: u.disabledAt?.toISOString() ?? null,
  lastLoginAt: u.lastLoginAt?.toISOString() ?? null,
  createdAt: u.createdAt.toISOString(),
  locked: Boolean(u.lockedUntil && u.lockedUntil > new Date()),
  lockedUntil: undefined,
});

/** Creates an account. Shared by the admin API and the bootstrap CLI. */
export async function createUser(db: Database, input: { email: string; displayName: string; roles: Role[]; password: string }) {
  const email = input.email.trim().toLowerCase();
  const problem = passwordProblems(input.password, email);
  if (problem) throw new BadRequestException({ error: "weak_password", message: problem });
  const [row] = await db
    .insert(users)
    .values({ email, displayName: input.displayName.trim(), roles: [...new Set(input.roles)], passwordHash: await hashPassword(input.password) })
    .onConflictDoNothing({ target: users.email })
    .returning(columns);
  if (!row) throw new ConflictException({ error: "email_taken" });
  return row;
}

@Injectable()
export class UsersService {
  constructor(@Inject(DB) private readonly db: Database, @Inject(AuditService) private readonly audit: AuditService) {}

  async list() {
    return (await this.db.select(columns).from(users).orderBy(asc(users.displayName))).map(view);
  }

  async create(input: { email: string; displayName: string; roles: Role[]; password: string }, ctx: StudioContext) {
    const row = await createUser(this.db, input);
    await this.audit.record({ actorId: ctx.user.id, action: "user.created", targetType: "user", targetId: row.id, detail: { roles: row.roles } });
    return view(row);
  }

  async update(id: string, input: { displayName?: string; roles?: Role[]; disabled?: boolean; unlock?: boolean; resetMfa?: boolean }, ctx: StudioContext) {
    const [current] = await this.db.select(columns).from(users).where(eq(users.id, id)).limit(1);
    if (!current) throw new NotFoundException({ error: "not_found" });
    if (id === ctx.user.id && (input.disabled || (input.roles && !input.roles.includes("admin")))) {
      throw new ForbiddenException({ error: "self_lockout", message: "You cannot disable yourself or remove your own admin role." });
    }
    // Never leave the newsroom without an active administrator.
    const losingAdmin = current.roles.includes("admin") && (input.disabled || (input.roles && !input.roles.includes("admin")));
    if (losingAdmin) {
      const [r] = await this.db.select({ n: sql<number>`count(*)::int` }).from(users).where(sql`'admin' = any(${users.roles}) and ${users.disabledAt} is null`);
      if ((r?.n ?? 0) <= 1) throw new ForbiddenException({ error: "last_admin" });
    }
    const set: Partial<typeof users.$inferInsert> = {};
    if (input.displayName !== undefined) set.displayName = input.displayName.trim();
    if (input.roles) set.roles = [...new Set(input.roles)];
    if (input.disabled !== undefined) set.disabledAt = input.disabled ? new Date() : null;
    if (input.unlock) Object.assign(set, { lockedUntil: null, failedAttempts: 0 });
    if (input.resetMfa) Object.assign(set, { totpEnabled: false, totpSecretEnc: null, totpLastStep: 0 });
    const row = await this.db.transaction(async (tx) => {
      const [u] = Object.keys(set).length ? await tx.update(users).set(set).where(eq(users.id, id)).returning(columns) : [current];
      if (input.disabled || input.roles || input.resetMfa) {
        await tx.update(sessions).set({ revokedAt: new Date() }).where(sql`${sessions.userId} = ${id} and ${sessions.revokedAt} is null`);
      }
      await this.audit.record({ actorId: ctx.user.id, action: "user.updated", targetType: "user", targetId: id, detail: { changes: Object.keys(input) } }, tx);
      return u!;
    });
    return view(row);
  }
}
