import { describe, expect, it } from "vitest";
import { loadEnv } from "../src/config/env.js";

const key = Buffer.alloc(32, 7).toString("base64");
const prod = { NODE_ENV: "production", DATABASE_URL: "postgres://u:p@db.example/hlj?sslmode=verify-full", STUDIO_ORIGINS: "https://a.example", STUDIO_SECRET_KEY: key };

describe("environment (production safety)", () => {
  it("treats blank optional values, as shipped in .env.example, as unset", () => {
    expect(loadEnv({ DATABASE_URL: prod.DATABASE_URL, STUDIO_SECRET_KEY: "", REVALIDATE_SECRET: "" }).STUDIO_SECRET_KEY).toBeUndefined();
  });
  it("refuses to start in production without the Studio key, with http origins or half-configured revalidation", () => {
    expect(loadEnv(prod).NODE_ENV).toBe("production");
    expect(() => loadEnv({ ...prod, STUDIO_SECRET_KEY: undefined })).toThrow(/STUDIO_SECRET_KEY/);
    expect(() => loadEnv({ ...prod, STUDIO_ORIGINS: "http://a.example" })).toThrow(/STUDIO_ORIGINS/);
    expect(() => loadEnv({ ...prod, WEB_REVALIDATE_URL: "https://a.example/api/revalidate" })).toThrow(/REVALIDATE_SECRET/);
  });
});
