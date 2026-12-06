import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { fileURLToPath } from "node:url";
import { loadEnv } from "../config/env.js";
import { createPool } from "./database.module.js";

/** Applies pending SQL migrations from apps/api/drizzle (generated, reviewed, committed). */
export async function runMigrations(databaseUrl: string) {
  const pool = createPool({ DATABASE_URL: databaseUrl, DB_POOL_MAX: 1 });
  try {
    await migrate(drizzle(pool), { migrationsFolder: fileURLToPath(new URL("../../drizzle", import.meta.url)) });
  } finally {
    await pool.end();
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const env = loadEnv();
  runMigrations(env.DATABASE_URL)
    .then(() => console.warn("migrations applied"))
    .catch((err: unknown) => { console.error("migration failed:", err instanceof Error ? err.message : err); process.exit(1); });
}
