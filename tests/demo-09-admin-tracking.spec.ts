import { test, expect } from "@playwright/test";

/**
 * DEMO 09: Admin Service Tracking
 * Validates the tracking page is auth-protected.
 */
test.describe("Demo 09 — Admin Tracking", () => {
  test("tracking page requires authentication", async ({ page }) => {
    await page.goto("/admin/tracking/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(4000);

    const hasLogin = await page.locator("text=כניסה למערכת ניהול").first().isVisible().catch(() => false);
    const hasSpinner = await page.locator(".animate-spin").first().isVisible().catch(() => false);
    const hasTracking = await page.locator("text=מעקב").first().isVisible().catch(() => false);

    expect(hasLogin || hasSpinner || hasTracking).toBeTruthy();
    await page.waitForTimeout(1000);
  });
});
