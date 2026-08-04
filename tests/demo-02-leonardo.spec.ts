import { test, expect } from "@playwright/test";

/**
 * DEMO 02: Leonardo City Tower Experience
 * Shows the building-specific landing page with 10% discount and dedicated CTA.
 * Marketing usage: Building-specific campaign demo.
 */
test.describe("Demo 02 — Leonardo Page", () => {
  test("Leonardo page with discount pricing and exclusive branding", async ({ page }) => {
    await page.goto("/leonardo");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(2000);

    // Exclusive badge
    await expect(page.locator("text=בלעדי לדיירי מגדל לאונרדו").first()).toBeVisible();

    // 10% discount
    await expect(page.locator("text=10%").first()).toBeVisible();
    await expect(page.locator("text=הנחה").first()).toBeVisible();

    // Discounted prices
    await page.evaluate(() => window.scrollTo({ top: 800, behavior: "smooth" }));
    await page.waitForTimeout(2000);
    await expect(page.locator("text=₪197").first().or(page.locator("text=197").first())).toBeVisible();
    await expect(page.locator("text=₪449").first().or(page.locator("text=449").first())).toBeVisible();

    // Scroll to additions and membership
    await page.evaluate(() => window.scrollTo({ top: 1500, behavior: "smooth" }));
    await page.waitForTimeout(1500);

    // Scroll to bottom CTA
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }));
    await page.waitForTimeout(2000);
    await expect(page.locator("text=clean.sb0.tech").first()).toBeVisible();
  });
});
