import { pathToFileURL } from "node:url";
import { articles as content, milestones as contentMilestones, sections as contentSections } from "@hlj/content";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { loadEnv } from "../config/env.js";
import { createPool } from "./database.module.js";
import * as schema from "./schema.js";

/**
 * Idempotent seed of the launch edition from @hlj/content (upserts by natural key).
 * Safe to re-run; never deletes rows the newsroom may have created.
 */
export async function seed(databaseUrl: string) {
  const pool = createPool({ DATABASE_URL: databaseUrl, DB_POOL_MAX: 2 });
  const db = drizzle(pool, { schema });
  try {
    await db.transaction(async (tx) => {
      for (const s of contentSections) {
        await tx.insert(schema.sections).values({ slug: s.slug, number: s.number, atmosphere: s.atmosphere, name: s.name, kicker: s.kicker, description: s.description, inNavigation: s.inNavigation })
          .onConflictDoUpdate({ target: schema.sections.slug, set: { number: s.number, atmosphere: s.atmosphere, name: s.name, kicker: s.kicker, description: s.description, inNavigation: s.inNavigation } });
      }
      for (const a of content) {
        const values = {
          slug: a.slug, sectionSlug: a.section, template: a.template, access: a.access, status: "published",
          title: a.title, dek: a.dek, byline: a.byline, body: a.body, plate: a.plate, tags: a.tags, image: a.image ?? null,
          publishedAt: new Date(`${a.publishedAt}T00:00:00Z`), updatedAt: new Date(`${a.updatedAt}T00:00:00Z`),
        };
        // Stories the newsroom has since edited in the Studio (version > 1) are left untouched.
        const [row] = await tx.insert(schema.articles).values(values)
          .onConflictDoUpdate({ target: schema.articles.slug, set: { ...values, updatedAt: values.updatedAt }, setWhere: sql`${schema.articles.version} = 1` })
          .returning({ id: schema.articles.id });
        if (!row) continue;
        await tx.delete(schema.articleRevisions).where(sql`${schema.articleRevisions.articleId} = ${row.id}`);
        await tx.insert(schema.articleRevisions).values(a.revisions.map((r) => ({ articleId: row.id, date: r.date, kind: r.kind, note: r.note })));
      }
      for (const m of contentMilestones) {
        await tx.insert(schema.milestones).values({ ...m, date: m.date ?? null })
          .onConflictDoUpdate({ target: schema.milestones.id, set: { ...m, date: m.date ?? null } });
      }
    });
  } finally {
    await pool.end();
  }
}

// Run directly (pnpm db:…). pathToFileURL keeps the check correct on Windows too (file:///C:/…).
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  seed(loadEnv().DATABASE_URL)
    .then(() => console.warn("seed complete"))
    .catch((err: unknown) => { console.error("seed failed:", err instanceof Error ? err.message : err); process.exit(1); });
}
