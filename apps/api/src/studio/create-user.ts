import { drizzle } from "drizzle-orm/node-postgres";
import { createInterface } from "node:readline";
import { parseArgs } from "node:util";
import { z } from "zod";
import { loadEnv } from "../config/env.js";
import { createPool } from "../database/database.module.js";
import * as schema from "../database/schema.js";
import { auditLog } from "../database/schema.js";
import { createUser } from "./users.service.js";

/**
 * Creates a Studio account from the command line (used for the first administrator).
 * The password is read from standard input — never from argv, which leaks into shell history
 * and process listings.
 *
 *   pnpm --filter @hlj/api studio:create-user --email ed@example.org --name "Editor" --roles admin,chief_editor
 */
async function readPassword(): Promise<string> {
  if (!process.stdin.isTTY) {
    let data = "";
    for await (const chunk of process.stdin) data += chunk;
    return data.replace(/\r?\n$/, "");
  }
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  const out = rl as unknown as { _writeToOutput: (s: string) => void; output: NodeJS.WriteStream };
  process.stdout.write("Password (min. 12 characters): ");
  out._writeToOutput = () => {}; // do not echo
  const pw = await new Promise<string>((resolve) => rl.question("", resolve));
  rl.close();
  process.stdout.write("\n");
  return pw;
}

async function main() {
  const { values } = parseArgs({ options: { email: { type: "string" }, name: { type: "string" }, roles: { type: "string" } } });
  const args = z
    .object({ email: z.email(), name: z.string().trim().min(2).max(80), roles: z.string().transform((s) => s.split(",").map((r) => r.trim())).pipe(z.array(z.enum(schema.ROLES)).min(1)) })
    .parse(values);
  const password = await readPassword();
  const pool = createPool({ DATABASE_URL: loadEnv().DATABASE_URL, DB_POOL_MAX: 1 });
  try {
    const db = drizzle(pool, { schema });
    const user = await createUser(db, { email: args.email, displayName: args.name, roles: args.roles, password });
    await db.insert(auditLog).values({ actorId: null, action: "user.created_cli", targetType: "user", targetId: user.id, detail: { roles: user.roles } });
    console.warn(`created ${user.email} (${user.roles.join(", ")}). Sign in at /studio and enrol a second factor.`);
  } finally {
    await pool.end();
  }
}

main().catch((err: unknown) => {
  const resp = (err as { response?: { message?: string; error?: string } }).response;
  console.error("create-user failed:", resp?.message ?? resp?.error ?? (err instanceof Error ? err.message : err));
  process.exit(1);
});
