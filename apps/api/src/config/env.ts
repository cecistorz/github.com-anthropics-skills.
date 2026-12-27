import { z } from "zod";

const Shape = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  DATABASE_URL: z.string().url().refine((u) => u.startsWith("postgres://") || u.startsWith("postgresql://"), "must be a PostgreSQL URL"),
  CORS_ORIGINS: z
    .string()
    .default("")
    .transform((s) => s.split(",").map((x) => x.trim()).filter(Boolean))
    .pipe(z.array(z.string().url())),
  TRUST_PROXY_HOPS: z.coerce.number().int().min(0).max(5).default(0),
  RATE_LIMIT_PER_MINUTE: z.coerce.number().int().min(1).max(10_000).default(120),
  /** Sign-in attempts per client per minute on the Studio's credential endpoints. */
  STUDIO_LOGIN_RATE_PER_MINUTE: z.coerce.number().int().min(1).max(1000).default(10),
  DB_POOL_MAX: z.coerce.number().int().min(1).max(100).default(10),
  /** 32 random bytes, base64. Encrypts TOTP secrets at rest. Required for MFA enrolment. */
  STUDIO_SECRET_KEY: z
    .string()
    .optional()
    .refine((k) => k === undefined || Buffer.from(k, "base64").length === 32, "must be 32 bytes, base64-encoded"),
  /** Browser origins allowed to perform Studio mutations (defaults to CORS_ORIGINS). */
  STUDIO_ORIGINS: z
    .string()
    .default("")
    .transform((s) => s.split(",").map((x) => x.trim()).filter(Boolean))
    .pipe(z.array(z.string().url())),
  /** Signed on-demand revalidation of the public site after publication. */
  WEB_REVALIDATE_URL: z.string().url().optional(),
  REVALIDATE_SECRET: z.string().min(32).optional(),

  /* ---------- Automated newsroom (worker) ---------- */
  /** Master switch for the daily automated story. The worker refuses to start without it. */
  NEWSROOM_ENABLED: z.enum(["true", "false"]).default("false").transform((v) => v === "true"),
  /** Claude API key. Read by the worker only; never sent to the browser. */
  ANTHROPIC_API_KEY: z.string().min(1).optional(),
  NEWSROOM_MODEL: z.string().min(1).default("claude-opus-5-5"),
  /** IANA time zone of the edition (publication time and the edition's calendar date). */
  NEWSROOM_TIMEZONE: z.string().default("America/Sao_Paulo").refine((tz) => {
    try { new Intl.DateTimeFormat("en", { timeZone: tz }); return true; } catch { return false; }
  }, "must be an IANA time zone"),
  /** Local publication and newsletter time, HH:MM. */
  NEWSROOM_PUBLISH_TIME: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "must be HH:MM").default("07:00"),
  /** How long before publication research starts (research, writing and fact-checking take minutes). */
  NEWSROOM_LEAD_MINUTES: z.coerce.number().int().min(15).max(600).default(90),
  /** Only events from the last N days qualify as news. */
  NEWSROOM_MAX_AGE_DAYS: z.coerce.number().int().min(1).max(14).default(3),
  /** Look for a freely licensed picture on Wikimedia Commons for each automated story. */
  NEWSROOM_IMAGES: z.enum(["true", "false"]).default("true").transform((v) => v === "true"),
  /** Wikimedia asks automated clients to identify themselves with a way to reach the operator. */
  COMMONS_USER_AGENT: z.string().min(10).max(300).optional(),
  /** Where failures are reported (an editor's address). Optional. */
  NEWSROOM_ALERT_EMAIL: z.string().email().optional(),

  /** Who is told when a Studio account is locked by wrong passwords. Optional; needs SMTP_URL and MAIL_FROM. */
  SECURITY_ALERT_EMAIL: z.string().email().optional(),

  /* ---------- Newsletter ---------- */
  /** Public origin of the website, used in e-mail links (e.g. https://highluxuryjournal.com). */
  PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
  /** SMTP connection URL (smtps://user:pass@host:465). Any provider: Amazon SES, Postmark, Resend, etc. */
  SMTP_URL: z.string().url().refine((u) => /^smtps?:\/\//.test(u), "must be an smtp:// or smtps:// URL").optional(),
  /** Sender, e.g. "High Luxury Journal <edicao@highluxuryjournal.com>". */
  MAIL_FROM: z.string().min(3).optional(),
  /** 32 random bytes, base64. Signs unsubscribe links. */
  NEWSLETTER_SECRET: z
    .string()
    .optional()
    .refine((k) => k === undefined || Buffer.from(k, "base64").length === 32, "must be 32 bytes, base64-encoded"),
  /** Messages per second sent to the SMTP provider. */
  MAIL_RATE_PER_SECOND: z.coerce.number().int().min(1).max(500).default(10),
  NEWSLETTER_SUBSCRIBE_RATE_PER_MINUTE: z.coerce.number().int().min(1).max(1000).default(5),
});

const isHttps = (u: string) => u.startsWith("https://");

/** Environment is validated once at boot. A misconfigured process refuses to start. */
const Env = Shape.superRefine((e, ctx) => {
  const refuse = (path: string, message: string) => ctx.addIssue({ code: "custom", path: [path], message });
  if (Boolean(e.WEB_REVALIDATE_URL) !== Boolean(e.REVALIDATE_SECRET) && e.NODE_ENV === "production") {
    refuse(e.REVALIDATE_SECRET ? "WEB_REVALIDATE_URL" : "REVALIDATE_SECRET", "set both or neither");
  }
  if (e.NODE_ENV !== "production") return;
  if (!e.STUDIO_SECRET_KEY) refuse("STUDIO_SECRET_KEY", "required in production (second factor)");
  if (!e.CORS_ORIGINS.every(isHttps)) refuse("CORS_ORIGINS", "must use https in production");
  if (!e.STUDIO_ORIGINS.every(isHttps)) refuse("STUDIO_ORIGINS", "must use https in production");
});
export type Env = z.infer<typeof Env>;

export function loadEnv(source: NodeJS.ProcessEnv = process.env): Env {
  // A blank line in .env means "not set", so a copied .env.example boots.
  const parsed = Env.safeParse(Object.fromEntries(Object.entries(source).filter(([, v]) => v !== "")));
  if (!parsed.success) {
    // Report variable names only — never values, which may contain credentials.
    const fields = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    throw new Error(`Invalid environment configuration — ${fields}`);
  }
  return parsed.data;
}

export const ENV = Symbol("ENV");
