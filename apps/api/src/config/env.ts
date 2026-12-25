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
