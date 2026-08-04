import { test, expect } from "@playwright/test";

/**
 * DEMO 06: Admin Bookings Management
 * Shows the full bookings table, filters, detail panel, and auto-dispatch.
 * Marketing usage: Booking management demo, dispatch showcase.
 */
test.describe("Demo 06 — Admin Bookings", () => {
  test("bookings table with filters and detail panel interaction", async ({ page }) => {
    await page.goto("/admin/bookings");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(3000);

    // Page loaded with bookings
    await expect(page.locator("h1").first()).toContainText("הזמנות");

    // Filter buttons visible
    await expect(page.locator("button:has-text('הכל')").first()).toBeVisible();

    // Click pending filter
    await page.locator("button:has-text('ממתין')").first().click();
    await page.waitForTimeout(1000);

    // Click back to all
    await page.locator("button:has-text('הכל')").first().click();
    await page.waitForTimeout(1000);

    // Click a booking row to open detail panel
    const firstRow = page.locator("tbody tr").first();
    if (await firstRow.isVisible()) {
      await firstRow.click();
      await page.waitForTimeout(1500);

      // Detail panel should show
      await expect(page.locator("text=שיבוץ עובד").first()).toBeVisible();
      await page.waitForTimeout(2000);
    }
  });
});
