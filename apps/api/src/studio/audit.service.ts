import { Inject, Injectable } from "@nestjs/common";
import { desc, eq, lt } from "drizzle-orm";
import { DB, type Database } from "../database/database.module.js";
import { auditLog, users } from "../database/schema.js";

type Executor = Pick<Database, "insert">;

export type AuditEntry = {
  actorId: string | null;
  action: string;
  targetType?: string;
  targetId?: string;
  detail?: Record<string, unknown>;
};

/** Append-only audit trail. Accepts a transaction so the audit row commits atomically with the change. */
@Injectable()
export class AuditService {
  constructor(@Inject(DB) private readonly db: Database) {}

  async record(entry: AuditEntry, tx: Executor = this.db) {
    await tx.insert(auditLog).values({
      actorId: entry.actorId,
      action: entry.action,
      targetType: entry.targetType ?? null,
      targetId: entry.targetId ?? null,
      detail: entry.detail ?? {},
    });
  }

  async list(limit: number, before?: number) {
    const rows = await this.db
      .select({ id: auditLog.id, at: auditLog.at, action: auditLog.action, targetType: auditLog.targetType, targetId: auditLog.targetId, detail: auditLog.detail, actor: users.displayName })
      .from(auditLog)
      .leftJoin(users, eq(users.id, auditLog.actorId))
      .where(before ? lt(auditLog.id, before) : undefined)
      .orderBy(desc(auditLog.id))
      .limit(limit + 1);
    const page = rows.slice(0, limit);
    return { data: page.map((r) => ({ ...r, at: r.at.toISOString() })), nextBefore: rows.length > limit ? page[page.length - 1]!.id : null };
  }
}
