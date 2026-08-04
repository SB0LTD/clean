import { test, expect } from "@playwright/test";

/**
 * DEMO 01: Landing Page Experience
 * Shows the premium landing page with all sections, animations, and navigation.
 * Marketing usage: Product overview, brand showcase.
 */
test.describe("Demo 01 — Landing Page", () => {
  test("full landing page scroll-through with all sections visible", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(2000); // Let animations play

    // Hero visible
    await expect(page.getByRole("heading", { name: /שירותי ניקיון פרימיום/ }).first()).toBeVisible();
    await expect(page.locator("text=הזמן עכשיו").first()).toBeVisible();

    // Slow scroll through all sections for video
    await page.evaluate(() => window.scrollTo({ top: 600, behavior: "smooth" }));
    await page.waitForTimeout(1500);

    // Packages section
    await page.evaluate(() => document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" }));
    await page.waitForTimeout(2000);
    await expect(page.locator("text=Classic").first()).toBeVisible();
    await expect(page.locator("text=Deluxe").first()).toBeVisible();

    // Additions section
    await page.evaluate(() => document.getElementById("additions")?.scrollIntoView({ behavior: "smooth" }));
    await page.waitForTimeout(1500);
    await expect(page.locator("text=תוספות").first()).toBeVisible();

    // Plans section
    await page.evaluate(() => document.getElementById("plans")?.scrollIntoView({ behavior: "smooth" }));
    await page.waitForTimeout(1500);
    await expect(page.locator("text=מנויים ותכניות").first()).toBeVisible();

    // Leonardo banner
    await page.evaluate(() => window.scrollBy({ top: 600, behavior: "smooth" }));
    await page.waitForTimeout(1500);

    // Business section
    await page.evaluate(() => document.getElementById("business")?.scrollIntoView({ behavior: "smooth" }));
    await page.waitForTimeout(1500);
    await expect(page.locator("text=חשבונית בחינם").first()).toBeVisible();

    // CTA
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }));
    await page.waitForTimeout(2000);
    await expect(page.locator("text=clean.sb0.tech").first()).toBeVisible();
  });
});
