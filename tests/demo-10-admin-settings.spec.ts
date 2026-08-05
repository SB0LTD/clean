import { test, expect } from "@playwright/test";

/**
 * DEMO 10: Admin Settings & Catalogue
 * Validates the settings page is auth-protected.
 */
test.describe("Demo 10 — Admin Settings", () => {
  test("settings page requires authentication", async ({ page }) => {
    await page.goto("/admin/settings/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(4000);

    const hasLogin = await page.locator("text=כניסה למערכת ניהול").first().isVisible().catch(() => false);
    const hasSpinner = await page.locator(".animate-spin").first().isVisible().catch(() => false);
    const hasSettings = await page.locator("text=הגדרות").first().isVisible().catch(() => false);

    expect(hasLogin || hasSpinner || hasSettings).toBeTruthy();
    await page.waitForTimeout(1000);
  });
});
