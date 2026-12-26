import { randomBytes } from "node:crypto";
import { describe, expect, it } from "vitest";
import {
  DUMMY_HASH, base32Decode, base32Encode, decryptSecret, encryptSecret, hashPassword, needsRehash, passwordProblems, signPayload, totpCode, totpStep, verifyPassword, verifyTotp,
} from "../src/studio/crypto.js";
import { MFA_REQUIRED, can, permissionsOf } from "../src/studio/rbac.js";
import { allowedActions, completenessProblems, resolveTransition } from "../src/studio/workflow.js";

describe("passwords", () => {
  it("hashes with a random salt and verifies", async () => {
    const a = await hashPassword("correct horse battery");
    const b = await hashPassword("correct horse battery");
    expect(a).not.toBe(b);
    expect(a.startsWith("$argon2id$v=19$m=19456,t=2,p=1$")).toBe(true);
    expect(needsRehash(a)).toBe(false);
    expect(await verifyPassword("correct horse battery", a)).toBe(true);
    expect(await verifyPassword("wrong horse battery", a)).toBe(false);
  });
  it("still verifies legacy scrypt hashes and flags them for an Argon2id rehash", async () => {
    const { scryptSync } = await import("node:crypto");
    const salt = randomBytes(16);
    const hash = scryptSync("correct horse battery".normalize("NFKC"), salt, 64, { N: 2 ** 15, r: 8, p: 1, maxmem: 128 * 2 ** 15 * 8 * 2 });
    const legacy = ["scrypt", 2 ** 15, 8, 1, salt.toString("base64url"), hash.toString("base64url")].join("$");
    expect(await verifyPassword("correct horse battery", legacy)).toBe(true);
    expect(await verifyPassword("wrong horse battery", legacy)).toBe(false);
    expect(needsRehash(legacy)).toBe(true);
  });
  it("refuses Argon2 hashes with abusive cost parameters", async () => {
    expect(await verifyPassword("x", "$argon2id$v=19$m=9999999,t=2,p=1$AAAAAAAAAAAAAAAAAAAAAA$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA")).toBe(false);
  });
  it("never matches the dummy hash and rejects malformed hashes", async () => {
    expect(await verifyPassword("anything", DUMMY_HASH)).toBe(false);
    expect(await verifyPassword("anything", "md5$abc")).toBe(false);
  });
  it("enforces a minimal password policy", () => {
    expect(passwordProblems("short", "a@b.c")).toMatch(/12/);
    expect(passwordProblems("password1234", "a@b.c")).toMatch(/comum/);
    expect(passwordProblems("editor-is-my-name", "editor@example.org")).toMatch(/e-mail/);
    expect(passwordProblems("a long and unusual phrase", "editor@example.org")).toBeNull();
  });
});

describe("TOTP (RFC 6238)", () => {
  // RFC 6238 appendix B, SHA-1 seed "12345678901234567890", truncated to 6 digits.
  const seed = base32Encode(Buffer.from("12345678901234567890"));
  it.each([
    [59, "287082"],
    [1111111109, "081804"],
    [1111111111, "050471"],
    [1234567890, "005924"],
    [2000000000, "279037"],
  ])("matches the reference vector at T=%i", (t, code) => {
    expect(totpCode(seed, totpStep(t * 1000))).toBe(code);
  });
  it("round-trips base32", () => {
    const buf = randomBytes(20);
    expect(base32Decode(base32Encode(buf)).equals(buf)).toBe(true);
  });
  it("accepts ±1 step of drift and returns the matched step", () => {
    const now = 1_700_000_000_000;
    const step = totpStep(now);
    expect(verifyTotp(seed, totpCode(seed, step), now)).toBe(step);
    expect(verifyTotp(seed, totpCode(seed, step - 1), now)).toBe(step - 1);
    expect(verifyTotp(seed, totpCode(seed, step + 2), now)).toBeNull();
    expect(verifyTotp(seed, "12345", now)).toBeNull();
  });
});

describe("secret encryption", () => {
  const key = randomBytes(32).toString("base64");
  it("round-trips and uses a fresh IV", () => {
    const a = encryptSecret("JBSWY3DPEHPK3PXP", key);
    expect(a).not.toBe(encryptSecret("JBSWY3DPEHPK3PXP", key));
    expect(decryptSecret(a, key)).toBe("JBSWY3DPEHPK3PXP");
  });
  it("detects tampering and wrong keys", () => {
    const a = encryptSecret("secret", key).split(".");
    a[3] = Buffer.from("tampered").toString("base64url");
    expect(() => decryptSecret(a.join("."), key)).toThrow();
    expect(() => decryptSecret(encryptSecret("secret", key), randomBytes(32).toString("base64"))).toThrow();
  });
});

describe("webhook signature", () => {
  it("is deterministic for a body, secret and timestamp", () => {
    expect(signPayload("{}", "s".repeat(32), 1)).toBe(signPayload("{}", "s".repeat(32), 1));
    expect(signPayload("{}", "s".repeat(32), 1)).not.toBe(signPayload("{ }", "s".repeat(32), 1));
    expect(signPayload("{}", "s".repeat(32), 1)).toMatch(/^t=1,v1=[0-9a-f]{64}$/);
  });
});

describe("RBAC", () => {
  it("applies least privilege per role", () => {
    expect(can(["contributor"], "article.create")).toBe(true);
    expect(can(["contributor"], "article.review")).toBe(false);
    expect(can(["editor"], "article.publish")).toBe(false);
    expect(can(["chief_editor"], "article.publish")).toBe(true);
    expect(can(["admin"], "article.publish")).toBe(false);
    expect(can(["admin"], "users.manage")).toBe(true);
  });
  it("combines roles", () => {
    expect(permissionsOf(["admin", "chief_editor"])).toEqual(expect.arrayContaining(["users.manage", "article.publish"]));
  });
  it("requires MFA for privileged permissions", () => {
    expect(MFA_REQUIRED.has("article.publish")).toBe(true);
    expect(MFA_REQUIRED.has("article.create")).toBe(false);
  });
});

describe("workflow", () => {
  it("allows only defined transitions", () => {
    expect(allowedActions("draft")).toEqual(["submit"]);
    expect(allowedActions("in_review")).toEqual(["request_changes", "approve"]);
    expect(allowedActions("retracted")).toEqual([]);
    expect(resolveTransition("draft", "publish")).toBeNull();
    expect(resolveTransition("approved", "publish")?.to).toBe("published");
    expect(resolveTransition("published", "retract")?.requiresNote).toBe(true);
  });
  it("demands completeness in both languages", () => {
    const words = Array.from({ length: 40 }, (_, i) => `w${i}`).join(" ");
    const full = { title: { pt: "T", en: "T" }, dek: { pt: "D", en: "D" }, byline: { pt: "B", en: "B" }, body: { pt: words, en: words }, plate: { caption: { pt: "C", en: "C" } } };
    expect(completenessProblems(full)).toEqual([]);
    expect(completenessProblems({ ...full, title: { pt: "T", en: " " }, body: { pt: "short", en: words } })).toEqual(["body.pt", "title.en"]);
  });
});
