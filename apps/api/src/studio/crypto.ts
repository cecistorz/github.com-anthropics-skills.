import * as nodeCrypto from "node:crypto";
import { createCipheriv, createDecipheriv, createHash, createHmac, hkdfSync, randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

/* ---------- Passwords: Argon2id (Node built-in, OWASP parameters); scrypt kept only to verify legacy hashes ---------- */

type Argon2Params = { message: string; nonce: Buffer; parallelism: number; tagLength: number; memory: number; passes: number };
type Argon2Fn = (alg: "argon2id", p: Argon2Params, cb: (err: Error | null, key: Buffer) => void) => void;
const argon2Raw = (nodeCrypto as unknown as { argon2?: Argon2Fn }).argon2;
if (typeof argon2Raw !== "function") throw new Error("Node 24.7+ is required: crypto.argon2 is unavailable.");
const argon2 = argon2Raw;

const argon2id = (password: string, nonce: Buffer, p: { m: number; t: number; p: number; len: number }) =>
  new Promise<Buffer>((resolve, reject) =>
    argon2("argon2id", { message: password.normalize("NFKC"), nonce, parallelism: p.p, tagLength: p.len, memory: p.m, passes: p.t },
      (err, key) => (err ? reject(err) : resolve(key))));

/** OWASP Password Storage Cheat Sheet: Argon2id, m = 19 MiB, t = 2, p = 1. */
const A2 = { m: 19_456, t: 2, p: 1, len: 32 };
const A2_PREFIX = "$argon2id$v=19$m=" + A2.m + ",t=" + A2.t + ",p=" + A2.p + "$";
const PHC = /^\$argon2id\$v=19\$m=(\d+),t=(\d+),p=(\d+)\$([A-Za-z0-9+/]+)\$([A-Za-z0-9+/]+)$/;
const b64 = (b: Buffer) => b.toString("base64").replace(/=+$/, "");

/** PHC string: $argon2id$v=19$m=19456,t=2,p=1$<salt>$<hash> (base64 without padding). */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = await argon2id(password, salt, A2);
  return A2_PREFIX + b64(salt) + "$" + b64(hash);
}

/** True when a stored hash is not Argon2id with the current parameters: rehash it after a successful login. */
export function needsRehash(stored: string): boolean {
  return !stored.startsWith(A2_PREFIX);
}

type ScryptOpts = { N: number; r: number; p: number; maxmem: number };
const scrypt = promisify(scryptCb) as (pw: string, salt: Buffer, len: number, opts: ScryptOpts) => Promise<Buffer>;
const maxmem = (n: number, r: number) => 128 * n * r * 2;

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  if (stored.startsWith("$argon2id$")) {
    const m = PHC.exec(stored);
    if (!m) return false;
    const expected = Buffer.from(m[5]!, "base64");
    const mem = Number(m[1]), passes = Number(m[2]), par = Number(m[3]);
    // Bound the cost parameters so a tampered row cannot exhaust memory or CPU.
    if (mem < 8 || mem > 262_144 || passes < 1 || passes > 10 || par < 1 || par > 8 || expected.length < 16 || expected.length > 64) return false;
    const actual = await argon2id(password, Buffer.from(m[4]!, "base64"), { m: mem, t: passes, p: par, len: expected.length });
    return timingSafeEqual(actual, expected);
  }
  // Legacy scrypt hashes (before December 2026): verified, then upgraded at login.
  const [alg, n, r, p, salt, hash] = stored.split("$");
  if (alg !== "scrypt" || !n || !r || !p || !salt || !hash) return false;
  if (Number(n) > 2 ** 17 || Number(r) > 16 || Number(p) > 4) return false;
  const expected = Buffer.from(hash, "base64url");
  const actual = await scrypt(password.normalize("NFKC"), Buffer.from(salt, "base64url"), expected.length, {
    N: Number(n), r: Number(r), p: Number(p), maxmem: maxmem(Number(n), Number(r)),
  });
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

/** Pre-shaped hash used to equalise timing when an account does not exist (anti-enumeration). */
export const DUMMY_HASH = A2_PREFIX + "A".repeat(22) + "$" + "A".repeat(43);

const COMMON = new Set(["password1234", "123456789012", "qwertyuiopas", "highluxuryjournal", "senha1234567", "admin1234567"]);
export function passwordProblems(pw: string, email: string): string | null {
  if (pw.length < 12) return "A senha deve ter pelo menos 12 caracteres.";
  if (pw.length > 256) return "A senha é longa demais.";
  if (COMMON.has(pw.toLowerCase())) return "Esta senha é comum demais.";
  const local = email.split("@")[0]?.toLowerCase() ?? "";
  if (local.length >= 4 && pw.toLowerCase().includes(local)) return "A senha não pode conter o seu e-mail.";
  return null;
}

/* ---------- Tokens ---------- */

export const randomToken = (bytes = 32) => randomBytes(bytes).toString("base64url");
export const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

/* ---------- Secret encryption at rest: AES-256-GCM ---------- */

function keyFrom(keyB64: string): Buffer {
  const key = Buffer.from(keyB64, "base64");
  if (key.length !== 32) throw new Error("STUDIO_SECRET_KEY must decode to 32 bytes");
  return key;
}

export function encryptSecret(plain: string, keyB64: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", keyFrom(keyB64), iv);
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  return ["v1", iv.toString("base64url"), cipher.getAuthTag().toString("base64url"), enc.toString("base64url")].join(".");
}

export function decryptSecret(token: string, keyB64: string): string {
  const [v, iv, tag, data] = token.split(".");
  if (v !== "v1" || !iv || !tag || !data) throw new Error("malformed secret");
  const decipher = createDecipheriv("aes-256-gcm", keyFrom(keyB64), Buffer.from(iv, "base64url"));
  decipher.setAuthTag(Buffer.from(tag, "base64url"));
  return Buffer.concat([decipher.update(Buffer.from(data, "base64url")), decipher.final()]).toString("utf8");
}

/* ---------- Known browsers: a mark the server signs for one person, so no list of devices is stored ---------- */

/** Signs the date of the last password change too: a new password forgets every browser. */
export function browserMark(userId: string, passwordChangedAt: Date, keyB64: string): string {
  const key = Buffer.from(hkdfSync("sha256", keyFrom(keyB64), "", "studio-browser", 32));
  return createHmac("sha256", key).update(`${userId}:${passwordChangedAt.getTime()}`).digest("base64url");
}

/* ---------- TOTP (RFC 6238: HMAC-SHA1, 30 s step, 6 digits) ---------- */

const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

export function base32Encode(buf: Buffer): string {
  let bits = 0;
  let value = 0;
  let out = "";
  for (const byte of buf) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += B32[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += B32[(value << (5 - bits)) & 31];
  return out;
}

export function base32Decode(s: string): Buffer {
  let bits = 0;
  let value = 0;
  const out: number[] = [];
  for (const c of s.replace(/=+$/, "").toUpperCase()) {
    const i = B32.indexOf(c);
    if (i < 0) throw new Error("invalid base32");
    value = (value << 5) | i;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Buffer.from(out);
}

export const totpStep = (now = Date.now()) => Math.floor(now / 30_000);

export function totpCode(secretB32: string, step: number): string {
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(step));
  const h = createHmac("sha1", base32Decode(secretB32)).update(counter).digest();
  const offset = h[h.length - 1]! & 0xf;
  const bin = ((h[offset]! & 0x7f) << 24) | (h[offset + 1]! << 16) | (h[offset + 2]! << 8) | h[offset + 3]!;
  return String(bin % 1_000_000).padStart(6, "0");
}

/** Returns the matched time-step (±1 for clock drift) or null. Callers must reject steps already used. */
export function verifyTotp(secretB32: string, code: string, now = Date.now()): number | null {
  if (!/^\d{6}$/.test(code)) return null;
  const current = totpStep(now);
  let match: number | null = null;
  for (const step of [current - 1, current, current + 1]) {
    // Compare every candidate (no early exit) to keep timing uniform.
    if (timingSafeEqual(Buffer.from(totpCode(secretB32, step)), Buffer.from(code))) match = step;
  }
  return match;
}

export const newTotpSecret = () => base32Encode(randomBytes(20));

/* ---------- Webhook signatures (HMAC-SHA256 with timestamp) ---------- */

export function signPayload(body: string, secret: string, timestamp = Math.floor(Date.now() / 1000)): string {
  const mac = createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
  return `t=${timestamp},v1=${mac}`;
}
