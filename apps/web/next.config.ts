import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
/** Newsroom API, reached server-side only (edition feed, Studio proxy). Never exposed to the browser. */
const API_ORIGIN = process.env.HLJ_API_ORIGIN?.replace(/\/$/, "");

/**
 * Content Security Policy.
 * Pages are statically generated, so per-request nonces are unavailable, and Next's inline
 * RSC payload scripts cannot be hashed ahead of time (verified: a hash-only policy blocks
 * hydration). Script files are same-origin and carry SRI integrity attributes; inline scripts
 * need 'unsafe-inline'. No editorial content is ever rendered as raw HTML, which removes the
 * injection vector this would otherwise expose. See docs/threat-model.md, "Residual risks".
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
];

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ["@hlj/content"],
  experimental: { sri: { algorithm: "sha256" } },
  images: { formats: ["image/avif", "image/webp"], remotePatterns: [] },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // The Studio sets its own, stricter policy with a nonce per request (see proxy.ts).
      { source: "/((?!studio(?:/|$)).*)", headers: [{ key: "Content-Security-Policy", value: csp }] },
      // The Studio is private: never indexed, never cached.
      { source: "/studio/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, { key: "Cache-Control", value: "no-store" }] },
      { source: "/studio", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, { key: "Cache-Control", value: "no-store" }] },
    ];
  },
  async rewrites() {
    // Same-origin proxy for the Studio API: the session cookie stays first-party, HttpOnly and
    // SameSite=Strict, and the browser never learns the API's address.
    return API_ORIGIN ? [{ source: "/api/studio/:path*", destination: `${API_ORIGIN}/v1/studio/:path*` }] : [];
  },
};

export default config;
