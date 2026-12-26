import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Unsubscribe links carry `<subscriberId>.<HMAC>`: stateless, unforgeable, valid for the
 * subscription's lifetime (the row is deleted on unsubscribe, so a reused link is a no-op).
 */
const mac = (id: string, secretB64: string) =>
  createHmac("sha256", Buffer.from(secretB64, "base64")).update(`unsubscribe:${id}`).digest("base64url");

export const unsubscribeToken = (id: string, secretB64: string) => `${id}.${mac(id, secretB64)}`;

export function verifyUnsubscribeToken(token: string, secretB64: string): string | null {
  const [id, sig, extra] = token.split(".");
  if (!id || !sig || extra !== undefined || !/^[0-9a-f-]{36}$/.test(id)) return null;
  const expected = Buffer.from(mac(id, secretB64));
  const given = Buffer.from(sig);
  return expected.length === given.length && timingSafeEqual(expected, given) ? id : null;
}
