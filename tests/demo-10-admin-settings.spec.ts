import { test, expect } from "@playwright/test";

/**
 * DEMO 10: Admin Settings & Catalogue
 * Shows the settings panel with packages, additions, coupons, and buildings management.
 * Marketing usage: Configuration and catalogue management demo.
 */
test.describe("Demo 10 — Admin Settings", () => {
  test("settings tabs with packages, coupons, and buildings", async ({ page }) => {
    await page.goto("/admin/settings");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(3000);

    // Page loaded
    await expect(page.locator("h1").first()).toContainText("הגדרות");

    // Default tab: Packages
    await expect(page.locator("text=Classic").first()).toBeVisible();
    await expect(page.locator("text=₪219").first()).toBeVisible();
    await page.waitForTimeout(1500);

    // Switch to Additions tab
    await page.locator("button:has-text('תוספות')").first().click();
    await page.waitForTimeout(1000);
    await expect(page.locator("text=חלונות").first()).toBeVisible();

    // Switch to Coupons tab
    await page.locator("button:has-text('קופונים')").first().click();
    await page.waitForTimeout(1000);
    await expect(page.locator("text=SB0FREE").first()).toBeVisible();
    await expect(page.locator("text=SB0ICITY").first()).toBeVisible();
    await expect(page.locator("text=SB0LEO").first()).toBeVisible();

    // Switch to Buildings tab
    await page.locator("button:has-text('בניינים')").first().click();
    await page.waitForTimeout(1000);
    await expect(page.locator("text=מגדל לאונרדו").first()).toBeVisible();

    await page.waitForTimeout(1500);
  });
});
