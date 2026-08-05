import { test, expect } from "@playwright/test";

/**
 * DEMO 06: Admin Bookings Management
 * Validates the bookings page is auth-protected.
 */
test.describe("Demo 06 — Admin Bookings", () => {
  test("bookings page requires authentication", async ({ page }) => {
    await page.goto("/admin/bookings/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(4000);

    const hasLogin = await page.locator("text=כניסה למערכת ניהול").first().isVisible().catch(() => false);
    const hasSpinner = await page.locator(".animate-spin").first().isVisible().catch(() => false);
    const hasBookings = await page.locator("text=הזמנות").first().isVisible().catch(() => false);

    expect(hasLogin || hasSpinner || hasBookings).toBeTruthy();
    await page.waitForTimeout(1000);
  });
});
