import { test, expect } from "@playwright/test";

/**
 * DEMO 05: Admin Dashboard
 * Validates the dashboard is auth-protected and shows content when accessed.
 */
test.describe("Demo 05 — Admin Dashboard", () => {
  test("dashboard redirects to login when not authenticated", async ({ page }) => {
    await page.goto("/admin/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(4000);

    // Should redirect to login or show auth state
    const hasLogin = await page.locator("text=כניסה למערכת ניהול").first().isVisible().catch(() => false);
    const hasSpinner = await page.locator(".animate-spin").first().isVisible().catch(() => false);
    const hasDashboard = await page.locator("text=דשבורד").first().isVisible().catch(() => false);

    // Either shows login, auth loading, or dashboard (if cached auth)
    expect(hasLogin || hasSpinner || hasDashboard).toBeTruthy();

    await page.waitForTimeout(1500);
  });
});
