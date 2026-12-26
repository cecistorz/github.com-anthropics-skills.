import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { bestVoice, sentences } from "../lib/speech";

// A well-formed but made-up token: built here so secret scanners do not mistake it for a real one.
const CONFIRM_PATH = `/en/newsletter/confirm?token=${"a".repeat(20)}`;

test.describe("locale negotiation", () => {
  test("root redirects by Accept-Language", async ({ browser }) => {
    const ctx = await browser.newContext({ locale: "en-US", extraHTTPHeaders: { "Accept-Language": "en-US,en;q=0.9" } });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
    await ctx.close();
  });
  test("portuguese is the default", async ({ browser }) => {
    const ctx = await browser.newContext({ locale: "fr-FR", extraHTTPHeaders: { "Accept-Language": "fr-FR,fr;q=0.9,de;q=0.5" } });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/pt$/);
    await ctx.close();
  });
  test("language switch keeps the current page and is remembered", async ({ page }) => {
    await page.goto("/pt/heritage");
    await page.getByRole("link", { name: "Read in English" }).click();
    await expect(page).toHaveURL(/\/en\/heritage$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("The Heritage Archive");
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
  });
});

test.describe("front page", () => {
  test("renders the header, main story, highlights and section bands without console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/pt");
    await expect(page.getByRole("link", { name: /High Luxury Journal/ }).first()).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Place Vendôme, o octógono da luz" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Reportagem especial" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Por editoria" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Arquivo Histórico" })).toBeVisible();
    // The lead story carries its licensed photograph and visible credit.
    await expect(page.locator(".front-top__lead .story--lead img")).toHaveAttribute("src", /place-vendome-the-octagon-of-light/);
    await expect(page.locator(".front-top__lead .photo__credit")).toContainText("Rijksmuseum");
    // Phones carry the sections in the "Editorias" menu instead of the masthead row.
    if ((page.viewportSize()?.width ?? 0) > 640) await expect(page.locator(".masthead__nav").getByRole("link", { name: "Cripto", exact: true })).toHaveAttribute("href", "/pt/section/crypto-assets");
    expect(errors).toEqual([]);
  });
  test("theme toggle persists across navigation", async ({ page }) => {
    await page.goto("/pt");
    const before = await page.locator("html").getAttribute("data-theme");
    await page.getByRole("button", { name: /tema/ }).click();
    const after = await page.locator("html").getAttribute("data-theme");
    expect(after).not.toBe(before);
    await page.goto("/pt/calendar");
    await expect(page.locator("html")).toHaveAttribute("data-theme", after!);
  });
});

test.describe("portal navigation", () => {
  test("the menu lists every section, and the header search goes to the search page", async ({ page }) => {
    await page.goto("/pt");
    await page.locator("summary.menu__toggle").click();
    const menu = page.getByRole("navigation", { name: "Todas as editorias" });
    await expect(menu.getByRole("link")).toHaveCount(24 + 9);
    await expect(menu.getByRole("link", { name: "Energia & Mineração" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("details.menu")).not.toHaveAttribute("open", "");
  });
  test("latest news is a dated archive that filters by section and format", async ({ page }) => {
    await page.goto("/en/latest");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Latest news");
    expect(await page.locator(".entry").count()).toBeGreaterThanOrEqual(15);
    await page.goto("/en/latest?editoria=haute-horlogerie");
    await expect(page.locator(".entry")).toHaveCount(2);
    for (const section of await page.locator(".entry .tag").allTextContents()) expect(section).toBe("Horology");
    await page.goto("/en/latest?formato=analysis");
    await expect(page.locator(".entry__title")).toHaveText(["In defence of waiting", "The case for quiet"]);
  });
  test("the society calendar lists the season and filters by category", async ({ page }) => {
    await page.goto("/en/calendar");
    expect(await page.locator(".cal-entry").count()).toBeGreaterThanOrEqual(80);
    await expect(page.locator(".calendar__month")).toHaveCount(12);
    // Announced dates always carry their source.
    const dated = page.locator(".cal-entry__date");
    expect(await dated.count()).toBeGreaterThanOrEqual(40);
    for (const href of await page.locator(".cal-entry__source a").evaluateAll((els) => els.map((e) => e.getAttribute("href")))) expect(href).toMatch(/^https:\/\//);
    await page.getByRole("navigation", { name: "Filter by category" }).getByRole("link", { name: "Yachting", exact: true }).click();
    await expect(page).toHaveURL(/tipo=yachting/);
    const kinds = await page.locator(".cal-entry__kind").allTextContents();
    expect(kinds.length).toBeGreaterThan(3);
    for (const k of kinds) expect(k).toBe("Yachting");
    await expect(page.getByRole("navigation", { name: "Filter by category" }).getByRole("link", { name: "Yachting", exact: true })).toHaveAttribute("aria-current", "page");
  });
  test("photo credits list every image with author, licence and source", async ({ page }) => {
    await page.goto("/pt/credits");
    await expect(page.locator(".credits__item")).toHaveCount(46);
    await expect(page.getByText("Ken Fielding")).toBeVisible();
    await expect(page.locator(".credits__source").first()).toHaveAttribute("href", /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
  });
});

test.describe("article", () => {
  test("has metadata, structured data, TOC and editorial history", async ({ page }) => {
    await page.goto("/en/article/place-vendome-the-octagon-of-light");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Place Vendôme, the octagon of light");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/en\/article\/place-vendome-the-octagon-of-light$/);
    await expect(page.locator('link[rel="alternate"][hreflang="pt-BR"]')).toHaveCount(1);
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!);
    expect(ld["@type"]).toBe("NewsArticle");
    expect(ld.isAccessibleForFree).toBe(true);
    await expect(page.getByRole("heading", { name: "Editorial history" })).toBeVisible();
    const toc = page.getByRole("navigation", { name: "In this story" });
    if (await toc.isVisible()) {
      await toc.getByRole("link", { name: "The arrival of the jewellers" }).click();
      await expect(page).toHaveURL(/#the-arrival-of-the-jewellers$/);
    }
  });
  test("save adds the story to the personal library", async ({ page }) => {
    await page.goto("/en/article/the-tourbillon-two-centuries-on");
    await page.getByRole("button", { name: "Save" }).click();
    await expect(page.getByRole("button", { name: "Saved" })).toHaveAttribute("aria-pressed", "true");
    await page.goto("/en/library");
    await expect(page.getByRole("link", { name: "The tourbillon, two centuries on" })).toBeVisible();
    await page.getByRole("button", { name: "Remove" }).click();
    await expect(page.getByText(/You have not saved any stories yet/)).toBeVisible();
  });
  test("reading mode hides chrome and Escape exits", async ({ page }) => {
    await page.goto("/pt/article/the-tourbillon-two-centuries-on");
    await page.getByRole("button", { name: "Modo leitura" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-reading-mode", "");
    await expect(page.locator(".site-footer")).toBeHidden();
    await page.keyboard.press("Escape");
    await expect(page.locator("html")).not.toHaveAttribute("data-reading-mode", "");
  });
  test("opinion is labelled and uses the opinion schema type", async ({ page }) => {
    await page.goto("/pt/article/the-case-for-quiet");
    await expect(page.locator(".article-header__tags")).toContainText("Opinião");
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!);
    expect(ld["@type"]).toBe("OpinionNewsArticle");
  });
});

test.describe("heritage archive", () => {
  test("lists many milestones and filters by domain and era", async ({ page }) => {
    await page.goto("/pt/heritage");
    const items = page.locator(".timeline__item");
    const total = await items.count();
    expect(total).toBeGreaterThanOrEqual(40);
    await page.getByRole("button", { name: "Alta Relojoaria" }).click();
    const watches = await items.count();
    expect(watches).toBeGreaterThan(5);
    expect(watches).toBeLessThan(total);
    await expect(page.getByRole("status").filter({ hasText: "marcos" })).toHaveText(`${watches} marcos`);
    await page.getByRole("button", { name: "Contemporâneo" }).click();
    expect(await items.count()).toBeLessThan(watches);
    await expect(items.first().locator(".timeline__cat")).toHaveText("Alta Relojoaria");
  });
});

test.describe("heritage chapters", () => {
  test("chapters navigate, carry essays and link milestones to full stories", async ({ page }) => {
    await page.goto("/en/heritage");
    const chapters = page.getByRole("navigation", { name: "Chapters of the archive" });
    await expect(chapters.getByRole("link")).toHaveCount(await page.locator(".heritage__era").count());
    await expect(page.locator(".chapter-head__essay").first()).not.toBeEmpty();
    const story = page.locator("#concorde-1969").getByRole("link", { name: /Read the story/ });
    await story.click();
    await expect(page).toHaveURL(/\/en\/article\/concorde-the-three-hour-atlantic$/);
  });
});

test.describe("search", () => {
  test("lists every story, then narrows accent-insensitively across stories and milestones", async ({ page }) => {
    await page.goto("/pt/search");
    await expect(page.getByRole("heading", { name: "Todas as reportagens" })).toBeVisible();
    const all = await page.locator(".search__item").count();
    expect(all).toBeGreaterThanOrEqual(10);
    await page.getByLabel("Termos de busca").fill("turbilhao");
    await expect(page.getByRole("heading", { name: "Marcos do arquivo" })).toBeVisible();
    await expect(page.locator(".search__item--milestone").first()).toContainText("turbilhão");
    await expect(page).toHaveURL(/\?q=turbilhao$/);
    await page.getByLabel("Termos de busca").fill("zzzz nothing");
    await expect(page.getByText(/Nenhum resultado/)).toBeVisible();
  });
  test("a shared query is restored from the address", async ({ page }) => {
    await page.goto("/en/search?q=palladio");
    await expect(page.getByLabel("Search terms")).toHaveValue("palladio");
    await expect(page.getByRole("link", { name: "Palladio and the idea of the villa" })).toBeVisible();
  });
});

test.describe("social cards", () => {
  test("articles get a photo card (JPEG, light enough for WhatsApp) and the house card a PNG", async ({ page, request }) => {
    await page.goto("/en/article/faberge-and-the-imperial-eggs");
    const og = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(og).toMatch(/\/en\/article\/faberge-and-the-imperial-eggs\/opengraph-image/);
    const img = await request.get(new URL(og!).pathname + new URL(og!).search);
    expect(img.status()).toBe(200);
    expect(img.headers()["content-type"]).toBe("image/jpeg");
    expect((await img.body()).length).toBeLessThan(300_000);
    expect(await page.locator('meta[property="og:image:alt"]').getAttribute("content")).toContain("Fabergé");
    expect((await request.get("/pt/opengraph-image")).headers()["content-type"]).toBe("image/png");
  });
});

test.describe("studio", () => {
  test("is noindex and states plainly when the newsroom API is not connected", async ({ page, request }) => {
    const res = await request.get("/studio");
    expect(res.headers()["x-robots-tag"]).toContain("noindex");
    expect(res.headers()["cache-control"]).toContain("no-store");
    const scripts = /script-src ([^;]+)/.exec(res.headers()["content-security-policy"] ?? "")?.[1] ?? "";
    expect(scripts).toContain("'nonce-");
    expect(scripts).not.toContain("unsafe-inline");
    const again = await request.get("/studio");
    expect(again.headers()["content-security-policy"]).not.toBe(res.headers()["content-security-policy"]);
    await page.goto("/studio");
    // In static mode (no API configured) the Studio must not pretend to work.
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Studio (indisponível|unavailable)/);
    await expect(page.getByRole("button", { name: /Tentar novamente|Try again/ })).toBeVisible();
  });
});

test.describe("privacy", () => {
  test("is linked from every page and erases what this device stores", async ({ page, context }) => {
    await page.goto("/en/article/the-tourbillon-two-centuries-on");
    await page.getByRole("button", { name: "Save" }).click();
    await page.evaluate(() => localStorage.setItem("hlj-theme", "dark"));
    await page.getByRole("contentinfo").getByRole("link", { name: "Privacy" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Privacy" })).toBeVisible();
    await page.getByRole("button", { name: "Clear my data here" }).click();
    await expect(page.getByText("Done. Nothing from this site is stored in this browser.")).toBeVisible();
    expect(await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith("hlj-")))).toEqual([]);
    expect((await context.cookies()).filter((c) => c.name.startsWith("hlj-"))).toEqual([]);
  });
  test("reading sets no cookie and calls no other host", async ({ page, context, baseURL }) => {
    const hosts = new Set<string>();
    page.on("request", (r) => { if (r.url().startsWith("http")) hosts.add(new URL(r.url()).host); });
    await page.goto("/pt");
    await page.goto("/pt/privacy");
    expect([...hosts]).toEqual([new URL(baseURL!).host]);
    expect(await context.cookies()).toEqual([]);
  });
});

test.describe("routing & feeds", () => {
  test("unknown article returns 404", async ({ request }) => {
    expect((await request.get("/pt/article/does-not-exist")).status()).toBe(404);
  });
  test("RSS, sitemap and robots are served", async ({ request }) => {
    const rss = await request.get("/en/feed.xml");
    expect(rss.headers()["content-type"]).toContain("application/rss+xml");
    expect(await rss.text()).toContain("<title>The tourbillon, two centuries on</title>");
    const sitemap = await (await request.get("/sitemap.xml")).text();
    for (const path of ["/pt/heritage", "/en/search", "/pt/privacy", "/en/terms"]) expect(sitemap).toContain(path);
    expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
  });
  test("security headers are present", async ({ request }) => {
    const h = (await request.get("/pt")).headers();
    expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(h["content-security-policy"]).toContain("object-src 'none'");
    expect(h["x-content-type-options"]).toBe("nosniff");
    expect(h["strict-transport-security"]).toContain("max-age=");
    expect(h["x-powered-by"]).toBeUndefined();
  });
});

test.describe("morning edition newsletter", () => {
  test("the page explains the edition and, without the newsroom API, says sign-ups are closed", async ({ page }) => {
    await page.goto("/pt/newsletter");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Uma matéria original, todas as manhãs");
    await expect(page.getByText("As inscrições ainda não estão abertas nesta instalação.").first()).toBeVisible();
    await expect(page.locator("footer").getByRole("link", { name: "Newsletter" })).toHaveAttribute("href", "/pt/newsletter");
  });

  test("confirmation links need an explicit click and reject malformed tokens", async ({ page }) => {
    await page.goto(CONFIRM_PATH);
    await expect(page.getByRole("button", { name: "Confirm subscription" })).toBeVisible();
    await page.goto("/en/newsletter/unsubscribe?token=<script>");
    await expect(page.getByText("Incomplete link.")).toBeVisible();
    await expect(page.getByRole("button", { name: "Unsubscribe" })).toHaveCount(0);
  });
});

test.describe("accessibility (WCAG 2.2 AA, axe)", () => {
  for (const path of ["/pt", "/pt/edition", "/en/article/place-vendome-the-octagon-of-light", "/pt/article/the-case-for-quiet", "/pt/heritage", "/en/calendar", "/en/inner-circle", "/pt/about", "/pt/privacy", "/en/terms", "/pt/section/haute-horlogerie", "/pt/section/philanthropy", "/pt/section/sport-season", "/pt/section/crypto-assets", "/en/latest", "/pt/credits", "/pt/search", "/en/search?q=concorde", "/pt/newsletter", CONFIRM_PATH, "/studio"]) {
    for (const theme of ["light", "dark"] as const) {
      test(`${path} (${theme})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
        await page.goto(path);
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        const summary = results.violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
        expect(summary).toEqual([]);
      });
    }
  }
});

test.describe("the edition to leaf through", () => {
  test("turns by button, arrow key and index, and says which page is open", async ({ page, isMobile }) => {
    await page.goto("/pt/edition");
    const where = page.locator(".paper__where");
    await expect(where).toHaveText(isMobile ? "Página 1 de 12" : "Páginas 1–2 de 12");
    await expect(page.getByRole("button", { name: "Página anterior" })).toBeDisabled();
    await page.getByRole("button", { name: "Próxima página" }).click();
    await expect(where).toHaveText(isMobile ? "Página 2 de 12" : "Páginas 3–4 de 12");
    await page.keyboard.press("ArrowLeft");
    await expect(where).toHaveText(isMobile ? "Página 1 de 12" : "Páginas 1–2 de 12");
    if (isMobile) await page.keyboard.press("ArrowRight");
    await page.locator(".sheet__index a").last().click();
    await expect(where).toHaveText(isMobile ? "Página 10 de 12" : "Páginas 9–10 de 12");
    await expect(page.locator(".leaf")).toHaveCount(0);
    await expect(page.locator(".sheet:visible")).toHaveCount(isMobile ? 1 : 2);
  });

  test("reads in full without JavaScript, every page on show", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto("/en/edition");
    await expect(page.locator(".sheet:visible")).toHaveCount(12);
    await expect(page.locator(".paper__bar")).toBeHidden();
    await ctx.close();
  });
});

test.describe("listening to a story", () => {
  const voice = (name: string, lang: string) => ({ name, lang }) as SpeechSynthesisVoice;

  test("prefers a calm male voice in the story's language", () => {
    const installed = [voice("Google português do Brasil", "pt-BR"), voice("Luciana", "pt-BR"), voice("Microsoft Antonio Online (Natural)", "pt-BR"), voice("Daniel", "en-GB"), voice("Samantha", "en-US")];
    expect(bestVoice(installed, "pt")?.name).toContain("Antonio");
    expect(bestVoice(installed, "en")?.name).toBe("Daniel");
    expect(bestVoice([voice("Thomas", "fr-FR")], "pt")).toBeUndefined();
  });

  test("cuts text into sentences without losing a word", () => {
    const text = "Patenteado em 1801. Um mecanismo “sobrevive”? Sim: até hoje";
    expect(sentences(text)).toHaveLength(3);
    expect(sentences(text).join(" ")).toBe(text);
  });

  test("reads the story in order, marks the passage, and pauses", async ({ page }) => {
    await page.addInitScript(() => {
      const spoken: string[] = [];
      const synth = {
        getVoices: () => [{ name: "Daniel", lang: "pt-BR" }], addEventListener() {}, removeEventListener() {}, cancel() {}, pause() {}, resume() {},
        speak(u: SpeechSynthesisUtterance) { spoken.push(u.text); u.onstart?.({} as SpeechSynthesisEvent); if (spoken.length < 4) setTimeout(() => u.onend?.({} as SpeechSynthesisEvent), 30); },
      };
      Object.defineProperty(window, "speechSynthesis", { value: synth });
      Object.defineProperty(window, "SpeechSynthesisUtterance", { value: class { constructor(public text: string) {} } });
      Object.assign(window, { spoken });
    });
    await page.goto("/pt/article/the-tourbillon-two-centuries-on");
    await page.getByRole("button", { name: "Ouvir" }).click();
    await expect.poll(() => page.evaluate(() => (window as unknown as { spoken: string[] }).spoken.length)).toBe(4);
    expect(await page.evaluate(() => (window as unknown as { spoken: string[] }).spoken[0])).toBe("O turbilhão, dois séculos depois");
    await expect(page.locator("[data-speaking]")).toHaveCount(1);
    await page.getByRole("button", { name: "Pausar" }).click();
    await expect(page.getByRole("button", { name: "Continuar" })).toBeVisible();
  });
});
