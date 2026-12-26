// Local development only: runs the API with a mailer that prints e-mails to the console instead
// of sending them, so sign-up and confirmation can be tried without an SMTP account.
// Usage (after `pnpm build`): node --env-file=.env scripts/dev-api.mjs
import { createApp } from "../dist/bootstrap.js";
import { loadEnv } from "../dist/config/env.js";

const env = loadEnv();
if (env.NODE_ENV === "production") throw new Error("dev-api.mjs must never run in production");
const consoleMailer = {
  configured: true,
  async send(m) {
    console.warn(`\n[dev-mail] subject: ${m.subject}\n${m.text}\n[dev-mail] end\n`);
  },
};
const app = await createApp(env, { mailer: consoleMailer });
await app.listen(env.PORT, "127.0.0.1");
console.warn(`dev API on http://127.0.0.1:${env.PORT} (e-mails are printed here, not sent)`);
