/**
 * Minimal, safe editorial markup. Output is a structured block tree — never HTML —
 * so rendering layers cannot be tricked into injecting markup (XSS by construction).
 */
export type Block =
  | { type: "paragraph"; text: string }
  | { type: "heading"; id: string; text: string }
  | { type: "quote"; text: string; cite?: string };

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function parseBody(source: string): Block[] {
  const blocks: Block[] = [];
  const seen = new Map<string, number>();
  for (const raw of source.split(/\n\s*\n/)) {
    const chunk = raw.trim().replace(/\s*\n\s*/g, " ");
    if (!chunk) continue;
    if (chunk.startsWith("## ")) {
      const text = chunk.slice(3).trim();
      const base = slugify(text) || "section";
      const n = seen.get(base) ?? 0;
      seen.set(base, n + 1);
      blocks.push({ type: "heading", id: n ? `${base}-${n + 1}` : base, text });
    } else if (chunk.startsWith("> ")) {
      const [quote, cite] = chunk.slice(2).split(" — ");
      blocks.push(cite ? { type: "quote", text: quote!.trim(), cite: cite.trim() } : { type: "quote", text: quote!.trim() });
    } else {
      blocks.push({ type: "paragraph", text: chunk });
    }
  }
  return blocks;
}

/** Words per minute for an attentive, literary read. */
const WPM = 220;
export function readingMinutes(source: string): number {
  const words = source.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WPM));
}
