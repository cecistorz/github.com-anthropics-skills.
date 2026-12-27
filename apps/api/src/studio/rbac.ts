import type { Role } from "../database/schema.js";

/**
 * Role-based access control with least privilege. Roles combine (a founder may hold several);
 * "admin" manages people and reads the audit trail but does not publish unless also chief_editor.
 */
export const PERMISSIONS = {
  "article.create": ["contributor", "editor", "chief_editor"],
  "article.edit_own_draft": ["contributor", "editor", "chief_editor"],
  "article.edit_any": ["editor", "chief_editor"],
  "article.review": ["editor", "chief_editor"],
  "article.edit_published": ["editor", "chief_editor"],
  "article.publish": ["chief_editor"],
  "frontpage.curate": ["chief_editor"],
  "users.manage": ["admin"],
  "audit.read": ["admin"],
} as const satisfies Record<string, readonly Role[]>;

export type Permission = keyof typeof PERMISSIONS;

/** Permissions that additionally require an enrolled second factor (TOTP). */
export const MFA_REQUIRED: ReadonlySet<Permission> = new Set<Permission>(["article.publish", "article.edit_published", "frontpage.curate", "users.manage", "audit.read"]);

export function can(roles: readonly Role[], perm: Permission): boolean {
  return (PERMISSIONS[perm] as readonly Role[]).some((r) => roles.includes(r));
}

export function permissionsOf(roles: readonly Role[]): Permission[] {
  return (Object.keys(PERMISSIONS) as Permission[]).filter((p) => can(roles, p));
}
