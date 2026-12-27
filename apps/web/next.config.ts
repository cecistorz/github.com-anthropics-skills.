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
  // Editorial photography: AVIF/WebP at a high quality for lead images, standard for teasers.
  images: { formats: ["image/avif", "image/webp"], remotePatterns: [
    // Freely licensed pictures chosen by the automated newsroom (optimised and served from this origin).
    { protocol: "https", hostname: "upload.wikimedia.org", pathname: "/wikipedia/commons/**" },
    { protocol: "https", hostname: "thumb.wikimedia.org", pathname: "/wikipedia/commons/**" },
  ], qualities: [75, 88], minimumCacheTTL: 2678400 },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Photographs are embedded elsewhere on purpose: the morning e-mail links its picture here, and
      // webmail shows it from another origin. Only images are opened up; pages stay same-origin.
      { source: "/images/:path*", headers: [{ key: "Cross-Origin-Resource-Policy", value: "cross-origin" }] },
      { source: "/_next/image", headers: [{ key: "Cross-Origin-Resource-Policy", value: "cross-origin" }] },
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
    return API_ORIGIN
      ? [
          { source: "/api/studio/:path*", destination: `${API_ORIGIN}/v1/studio/:path*` },
          // Newsletter sign-up, confirmation and (one-click) unsubscribe, same-origin.
          { source: "/api/newsletter/:path*", destination: `${API_ORIGIN}/v1/newsletter/:path*` },
        ]
      : [];
  },
};

export default config;
