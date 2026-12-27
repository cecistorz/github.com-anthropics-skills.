import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { EDITION_TAG } from "@/lib/edition";

/**
 * Signed on-demand revalidation, called by the newsroom API after publication, correction,
 * retraction or front-page changes. Signature: HMAC-SHA256 over "<timestamp>.<body>" with
 * REVALIDATE_SECRET, header `x-hlj-signature: t=<unix>,v1=<hex>`; replays older than 5 minutes
 * are refused. The body is not trusted for anything beyond logging: the whole edition is refreshed.
 */
export const dynamic = "force-dynamic";
const TOLERANCE_S = 300;

function verify(body: string, header: string | null, secret: string): boolean {
  const m = /^t=(\d{1,12}),v1=([0-9a-f]{64})$/.exec(header ?? "");
  if (!m) return false;
  const ts = Number(m[1]);
  if (Math.abs(Date.now() / 1000 - ts) > TOLERANCE_S) return false;
  const expected = createHmac("sha256", secret).update(`${ts}.${body}`).digest();
  const given = Buffer.from(m[2]!, "hex");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** Reads at most `max` bytes: Content-Length is only a claim, and chunked requests carry none. */
async function readCapped(req: Request, max: number): Promise<string | null> {
  const reader = req.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return Buffer.concat(chunks).toString("utf8");
    size += value.byteLength;
    if (size > max) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
}

export async function POST(req: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || secret.length < 32) return Response.json({ error: "not_configured" }, { status: 404 });
  const length = Number(req.headers.get("content-length") ?? "0");
  if (length > 16_384) return Response.json({ error: "too_large" }, { status: 413 });
  const body = await readCapped(req, 16_384);
  if (body === null) return Response.json({ error: "too_large" }, { status: 413 });
  if (!verify(body, req.headers.get("x-hlj-signature"), secret)) return Response.json({ error: "invalid_signature" }, { status: 401 });
  // Corrections and retractions must not be served stale: expire immediately.
  revalidateTag(EDITION_TAG, { expire: 0 });
  return Response.json({ revalidated: true }, { headers: { "Cache-Control": "no-store" } });
}
