// Local development: Next dev server wired to the local newsroom API.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
const cwd = fileURLToPath(new URL(".", import.meta.url));
spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev", "-p", "3030"], {
  cwd, stdio: "inherit",
  env: { ...process.env, HLJ_API_ORIGIN: process.env.HLJ_API_ORIGIN ?? "http://127.0.0.1:4000", NEXT_PUBLIC_SITE_URL: "http://localhost:3030" },
}).on("exit", (code) => process.exit(code ?? 0));
