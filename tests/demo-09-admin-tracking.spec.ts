import { test, expect } from "@playwright/test";

/**
 * DEMO 09: Admin Service Tracking
 * Shows live service tracking with timelines and status progression.
 * Marketing usage: Real-time tracking demo.
 */
test.describe("Demo 09 — Admin Tracking", () => {
  test("live tracking page with service timelines", async ({ page }) => {
    await page.goto("/admin/tracking");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(3000);

    // Page loaded
    await expect(page.locator("text=מעקב שירותים").first()).toBeVisible();
    await expect(page.locator("text=מעקב חי").first()).toBeVisible();

    // Completed section
    await expect(page.locator("text=הושלמו היום").first()).toBeVisible();

    await page.waitForTimeout(2000);
  });
});
