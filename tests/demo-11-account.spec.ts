import { test, expect } from "@playwright/test";

/**
 * DEMO 11: Customer Account Dashboard
 * Shows the account page with bookings, properties, plans, and payments tabs.
 * Marketing usage: Customer experience demo.
 */
test.describe("Demo 11 — Customer Account", () => {
  test("account page with all tabs and repeat booking", async ({ page }) => {
    await page.goto("/account");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(2000);

    // Account header
    await expect(page.locator("text=החשבון שלי").first()).toBeVisible();

    // Tabs visible
    await expect(page.locator("text=הזמנות").first()).toBeVisible();
    await expect(page.locator("text=נכסים").first()).toBeVisible();
    await expect(page.locator("text=מנויים").first()).toBeVisible();
    await expect(page.locator("text=תשלומים").first()).toBeVisible();

    // Repeat booking card
    await expect(page.locator("text=הזמנה חוזרת בקליק").first()).toBeVisible();
    await page.waitForTimeout(1500);

    // Switch to properties tab
    await page.locator("button:has-text('נכסים')").or(page.locator("text=נכסים")).first().click();
    await page.waitForTimeout(1000);

    // Switch to plans tab
    await page.locator("button:has-text('מנויים')").or(page.locator("text=מנויים")).first().click();
    await page.waitForTimeout(1000);

    // Switch to payments tab
    await page.locator("button:has-text('תשלומים')").or(page.locator("text=תשלומים")).first().click();
    await page.waitForTimeout(1500);
  });
});
