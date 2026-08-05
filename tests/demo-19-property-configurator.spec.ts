import { test, expect } from "@playwright/test";

/**
 * DEMO 19: Property Configurator
 * Tests the room/size/floor selector that appears after a building is selected.
 */
test.describe("Demo 19 — Property Configurator", () => {
  test("3D map shows address search bar", async ({ page }) => {
    await page.goto("/book/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1500);

    // Click 3D map
    await page.locator("text=מפה תלת מימדית").first().click();
    await page.waitForTimeout(3000);

    // Address search should be visible
    const searchInput = page.locator("input[placeholder*='חפשו כתובת']");
    await expect(searchInput).toBeVisible();

    await page.waitForTimeout(1500);
  });

  test("general flow shows choice screen with 3 options", async ({ page }) => {
    await page.goto("/book/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1500);

    // Three options visible
    await expect(page.locator("text=מפה תלת מימדית").first()).toBeVisible();
    await expect(page.locator("text=המיקום שלי").first()).toBeVisible();
    await expect(page.locator("text=חיפוש כתובת").first()).toBeVisible();

    // Leonardo shortcut
    await expect(page.locator("text=דיירי מגדל לאונרדו").first()).toBeVisible();

    await page.waitForTimeout(1500);
  });
});
