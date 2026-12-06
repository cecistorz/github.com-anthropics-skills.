import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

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
  test("renders masthead, cover and editorial bands without console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/pt");
    await expect(page.getByRole("link", { name: /High Luxury Journal/ }).first()).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Place Vendôme, o octógono da luz" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Destaques do editor" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Do arquivo" })).toBeVisible();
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
    await expect(page.locator(".article-head__opinion")).toHaveText("Opinião");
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

test.describe("routing & feeds", () => {
  test("unknown article returns 404", async ({ request }) => {
    expect((await request.get("/pt/article/does-not-exist")).status()).toBe(404);
  });
  test("RSS, sitemap and robots are served", async ({ request }) => {
    const rss = await request.get("/en/feed.xml");
    expect(rss.headers()["content-type"]).toContain("application/rss+xml");
    expect(await rss.text()).toContain("<title>The tourbillon, two centuries on</title>");
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("/pt/heritage");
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

test.describe("accessibility (WCAG 2.2 AA, axe)", () => {
  for (const path of ["/pt", "/en/article/place-vendome-the-octagon-of-light", "/pt/article/the-case-for-quiet", "/pt/heritage", "/en/calendar", "/en/inner-circle", "/pt/about", "/pt/section/haute-horlogerie", "/pt/section/philanthropy"]) {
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
