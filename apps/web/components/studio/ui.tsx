import type { Status } from "@/lib/studio/api";
import type { StudioDict, StudioLang } from "@/lib/studio/i18n";

export function StatusBadge({ status, t }: { status: Status; t: StudioDict }) {
  return <span className={`studio-badge studio-badge--${status}`}>{t.status[status]}</span>;
}

export function formatWhen(iso: string, lang: StudioLang) {
  return new Intl.DateTimeFormat(lang === "pt" ? "pt-BR" : "en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(iso));
}

export const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
