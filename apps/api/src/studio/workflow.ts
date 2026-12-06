import type { Permission } from "./rbac.js";

export const STATUSES = ["draft", "in_review", "approved", "scheduled", "published", "retracted"] as const;
export type Status = (typeof STATUSES)[number];
export const ACTIONS = ["submit", "request_changes", "approve", "schedule", "publish", "unschedule", "retract"] as const;
export type Action = (typeof ACTIONS)[number];

export type Rule = { from: readonly Status[]; to: Status; permission: Permission; requiresNote?: boolean; requiresComplete?: boolean };

/** The editorial workflow as data: every allowed transition and who may perform it. */
export const WORKFLOW: Record<Action, Rule> = {
  submit: { from: ["draft"], to: "in_review", permission: "article.edit_own_draft", requiresComplete: true },
  request_changes: { from: ["in_review"], to: "draft", permission: "article.review", requiresNote: true },
  approve: { from: ["in_review"], to: "approved", permission: "article.review", requiresComplete: true },
  schedule: { from: ["approved"], to: "scheduled", permission: "article.publish", requiresComplete: true },
  publish: { from: ["approved", "scheduled"], to: "published", permission: "article.publish", requiresComplete: true },
  unschedule: { from: ["scheduled"], to: "approved", permission: "article.publish" },
  retract: { from: ["published", "scheduled"], to: "retracted", permission: "article.publish", requiresNote: true },
};

export function allowedActions(status: Status): Action[] {
  return ACTIONS.filter((a) => WORKFLOW[a].from.includes(status));
}

export function resolveTransition(status: Status, action: Action): Rule | null {
  const rule = WORKFLOW[action];
  return rule.from.includes(status) ? rule : null;
}

type Bilingual = { pt: string; en: string };

/** A story may leave draft only when it is complete in every language. */
export function completenessProblems(a: { title: Bilingual; dek: Bilingual; body: Bilingual; byline: Bilingual; plate: { caption: Bilingual } }): string[] {
  const problems: string[] = [];
  for (const l of ["pt", "en"] as const) {
    if (!a.title[l].trim()) problems.push(`title.${l}`);
    if (!a.dek[l].trim()) problems.push(`dek.${l}`);
    if (!a.byline[l].trim()) problems.push(`byline.${l}`);
    // The caption is the plate's text alternative: required for accessibility.
    if (!a.plate.caption[l].trim()) problems.push(`plate.caption.${l}`);
    if (a.body[l].trim().split(/\s+/).filter(Boolean).length < 40) problems.push(`body.${l}`);
  }
  return problems;
}
