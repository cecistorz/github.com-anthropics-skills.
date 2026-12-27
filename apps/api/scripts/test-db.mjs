// Local disposable PostgreSQL for integration tests (no Docker needed).
// Usage: node scripts/test-db.mjs  → prints TEST_DATABASE_URL and keeps running until Ctrl+C.
import EmbeddedPostgres from "embedded-postgres";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const port = Number(process.env.TEST_DB_PORT ?? 54329);
const pg = new EmbeddedPostgres({
  databaseDir: mkdtempSync(join(tmpdir(), "hlj-pg-")),
  user: "hlj",
  password: "test-only",
  port,
  persistent: false,
  // UTF-8 regardless of the host locale (Windows would otherwise default to WIN1252).
  initdbFlags: ["--encoding=UTF8", "--locale=C"],
});
await pg.initialise();
await pg.start();
await pg.createDatabase("hlj_test");
process.stdout.write(`TEST_DATABASE_URL=postgres://hlj:test-only@127.0.0.1:${port}/hlj_test
`);
const stop = async () => { await pg.stop(); process.exit(0); };
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
setInterval(() => {}, 1 << 30);
