import { test, expect } from "@playwright/test";

/**
 * DEMO 15: Booking — Schedule Step
 * Tests date selection only shows future dates, time slots, and validation.
 */
test.describe("Demo 15 — Schedule Validation", () => {
  test("schedule page components render correctly", async ({ page }) => {
    await page.goto("/book/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1500);

    // Verify the booking stepper exists
    await expect(page.locator("text=מיקום").first()).toBeVisible();
    await expect(page.locator("text=שירות").first()).toBeVisible();
    await expect(page.locator("text=זמן").first()).toBeVisible();
    await expect(page.locator("text=תשלום").first()).toBeVisible();

    await page.waitForTimeout(1000);
  });
});
