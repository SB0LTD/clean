import { test, expect } from "@playwright/test";

/**
 * DEMO 08: Admin Calendar & Dispatch
 * Shows weekly calendar view with booking cells and unassigned sidebar.
 * Marketing usage: Scheduling and dispatch demo.
 */
test.describe("Demo 08 — Admin Calendar", () => {
  test("weekly calendar with time slots and dispatch sidebar", async ({ page }) => {
    await page.goto("/admin/calendar");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(3000);

    // Page loaded
    await expect(page.locator("h1").first()).toContainText("יומן ושיבוץ");

    // Time slots visible
    await expect(page.locator("text=08:00").first()).toBeVisible();

    // Today button
    await expect(page.locator("button:has-text('היום')").first()).toBeVisible();

    // Unassigned sidebar
    await expect(page.locator("text=ממתינים לשיבוץ").first()).toBeVisible();

    await page.waitForTimeout(2000);
  });
});
