import { BadRequestException } from "@nestjs/common";
import { z } from "zod";

/** Parse untrusted input with a schema; failures become a 400 listing field paths (never echoing values). */
export function parseInput<T extends z.ZodType>(schema: T, input: unknown): z.output<T> {
  const r = schema.safeParse(input);
  if (!r.success) {
    throw new BadRequestException({
      error: "invalid_request",
      issues: r.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
    });
  }
  return r.data;
}

export const Locale = z.enum(["pt", "en"]).default("pt");
export const Slug = z.string().regex(/^[a-z0-9-]{1,120}$/, "invalid slug");

/** Opaque keyset cursor: base64url({ p: ISO publishedAt, i: uuid }). */
const CursorShape = z.object({ p: z.iso.datetime(), i: z.uuid() });
export type Cursor = z.infer<typeof CursorShape>;
export const encodeCursor = (c: Cursor) => Buffer.from(JSON.stringify(c)).toString("base64url");
export const CursorParam = z
  .string()
  .max(200)
  .transform((s, ctx) => {
    try {
      const parsed = CursorShape.safeParse(JSON.parse(Buffer.from(s, "base64url").toString("utf8")));
      if (parsed.success) return parsed.data;
    } catch { /* fallthrough */ }
    ctx.addIssue({ code: "custom", message: "invalid cursor" });
    return z.NEVER;
  });
