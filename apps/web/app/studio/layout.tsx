import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/story.css";
import "@/styles/article.css";
import "@/styles/studio.css";

import type { Metadata, Viewport } from "next";
import { connection } from "next/server";
import { StudioShell } from "@/components/studio/StudioShell";
import { display, serif, ui } from "@/lib/fonts";

export const metadata: Metadata = {
  title: { default: "Studio — High Luxury Journal", template: "%s — Studio" },
  robots: { index: false, follow: false, nocache: true },
  referrer: "same-origin",
};

export const viewport: Viewport = { themeColor: "#0c0c0d", colorScheme: "dark" };

/** The Studio is a separate root layout: its own chrome, dark command-centre surface, no public header. */
export default async function StudioLayout({ children }: LayoutProps<"/studio">) {
  await connection(); // rendered per request: the CSP nonce must be fresh
  return (
    <html lang="pt-BR" data-theme="dark" className={`${display.variable} ${serif.variable} ${ui.variable}`}>
      <body className="studio">
        <StudioShell>{children}</StudioShell>
      </body>
    </html>
  );
}
