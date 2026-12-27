"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@hlj/content";

export function LocaleSwitch({ locale, label, short }: { locale: Locale; label: string; short: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  const target: Locale = locale === "pt" ? "en" : "pt";
  const href = pathname.replace(/^\/(pt|en)(?=\/|$)/, `/${target}`);
  return (
    <Link
      href={href}
      hrefLang={target === "pt" ? "pt-BR" : "en"}
      lang={target === "pt" ? "pt-BR" : "en"}
      className="locale-switch"
      title={label}
      onClick={() => {
        document.cookie = `hlj-locale=${target}; path=/; max-age=31536000; samesite=lax; secure`;
      }}
    >
      {short}<span className="visually-hidden"> — {label}</span>
    </Link>
  );
}
