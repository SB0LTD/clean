import { test, expect } from "@playwright/test";

/**
 * DEMO 11: Customer Account Dashboard
 * Shows the account page with bookings, properties, plans, and payments tabs.
 * Marketing usage: Customer experience demo.
 */
test.describe("Demo 11 — Customer Account", () => {
  test("account page shows login prompt for unauthenticated users", async ({ page }) => {
    await page.goto("/account/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(2000);

    // Account header shows for non-logged-in users
    await expect(page.locator("text=החשבון שלי").first()).toBeVisible();

    // Shows prompt to make first booking
    await expect(page.locator("text=הזמנה ראשונה").first()).toBeVisible();

    await page.waitForTimeout(1500);
  });
});
