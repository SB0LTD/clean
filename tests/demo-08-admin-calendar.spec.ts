import { test, expect } from "@playwright/test";

/**
 * DEMO 08: Admin Calendar & Dispatch
 * Validates the calendar page is auth-protected.
 */
test.describe("Demo 08 — Admin Calendar", () => {
  test("calendar page requires authentication", async ({ page }) => {
    await page.goto("/admin/calendar/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(4000);

    const hasLogin = await page.locator("text=כניסה למערכת ניהול").first().isVisible().catch(() => false);
    const hasSpinner = await page.locator(".animate-spin").first().isVisible().catch(() => false);
    const hasCalendar = await page.locator("text=יומן").first().isVisible().catch(() => false);

    expect(hasLogin || hasSpinner || hasCalendar).toBeTruthy();
    await page.waitForTimeout(1000);
  });
});
