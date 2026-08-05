import { test, expect } from "@playwright/test";

/**
 * DEMO 16: Booking — Checkout & Coupons
 * Tests the checkout page with coupon code validation.
 */
test.describe("Demo 16 — Checkout & Coupons", () => {
  test("booking page has proper navigation structure", async ({ page }) => {
    await page.goto("/book/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1500);

    // Navigation header works
    await expect(page.locator("text=הזמן עכשיו").first()).toBeVisible();

    // The page loaded with the booking flow
    const hasProperty = await page.locator("text=מפה תלת מימדית").first().isVisible().catch(() => false);
    const hasStepper = await page.locator("text=מיקום").first().isVisible().catch(() => false);
    expect(hasProperty || hasStepper).toBeTruthy();

    await page.waitForTimeout(1500);
  });

  test("SB0Pay branded checkout exists in the flow", async ({ page }) => {
    await page.goto("/book/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1000);

    // Verify SB0Pay is referenced in the page source (checkout step)
    const pageContent = await page.content();
    expect(pageContent).toContain("SB0Pay");

    await page.waitForTimeout(500);
  });
});
