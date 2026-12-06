import { describe, expect, it } from "vitest";
import { loadEnv } from "../src/config/env.js";

describe("environment validation", () => {
  it("parses a valid configuration with defaults", () => {
    const env = loadEnv({ DATABASE_URL: "postgres://u:p@db:5432/hlj", CORS_ORIGINS: "https://a.example, https://b.example" });
    expect(env.PORT).toBe(4000);
    expect(env.CORS_ORIGINS).toEqual(["https://a.example", "https://b.example"]);
  });
  it("refuses to boot on invalid config and never echoes secret values", () => {
    expect(() => loadEnv({ DATABASE_URL: "mysql://user:s3cret@db/x" })).toThrow(/DATABASE_URL/);
    try { loadEnv({ DATABASE_URL: "mysql://user:s3cret@db/x" }); } catch (e) { expect(String(e)).not.toContain("s3cret"); }
  });
});
