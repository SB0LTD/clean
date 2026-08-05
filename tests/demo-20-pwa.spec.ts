import { test, expect } from "@playwright/test";

/**
 * DEMO 20: PWA & Performance
 * Tests PWA manifest, service worker, and basic performance indicators.
 */
test.describe("Demo 20 — PWA & Performance", () => {
  test("PWA manifest is accessible", async ({ page }) => {
    const response = await page.goto("/manifest.json");
    expect(response?.status()).toBe(200);

    const manifest = await response?.json();
    expect(manifest.name).toContain("SB0 Clean");
    expect(manifest.display).toBe("standalone");
    expect(manifest.dir).toBe("rtl");
    expect(manifest.lang).toBe("he");
  });

  test("service worker file is accessible", async ({ page }) => {
    const response = await page.goto("/sw.js");
    expect(response?.status()).toBe(200);

    const content = await response?.text();
    expect(content).toContain("CACHE_NAME");
  });

  test("page loads with proper meta tags", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");

    // RTL and Hebrew
    const html = page.locator("html");
    await expect(html).toHaveAttribute("lang", "he");
    await expect(html).toHaveAttribute("dir", "rtl");

    // Theme color
    const themeColor = page.locator("meta[name='theme-color']");
    await expect(themeColor).toHaveAttribute("content", "#1a2340");
  });

  test("logo images load correctly", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Logo in header
    const logo = page.locator("img[alt='SB0']").first();
    await expect(logo).toBeVisible();

    // Check image loaded (natural dimensions > 0)
    const loaded = await logo.evaluate((img: HTMLImageElement) => img.naturalWidth > 0);
    expect(loaded).toBe(true);
  });
});
