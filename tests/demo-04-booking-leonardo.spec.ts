import { test, expect } from "@playwright/test";

/**
 * DEMO 04: Leonardo Booking Flow
 * Shows navigating to the Leonardo 3D tower from the booking page.
 * Marketing usage: Leonardo-specific campaign, 3D tech showcase.
 */
test.describe("Demo 04 — Leonardo Booking Flow", () => {
  test("Leonardo booking — navigate to 3D tower via shortcut", async ({ page }) => {
    await page.goto("/book/?building=leonardo&discount=10");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(2000);

    // The choice screen shows with Leonardo shortcut
    const leonardoBtn = page.locator("text=דיירי מגדל לאונרדו").first();
    await expect(leonardoBtn).toBeVisible();

    // Click the Leonardo shortcut
    await leonardoBtn.click();
    await page.waitForTimeout(3000);

    // Now should be in the 3D building view
    const hasFloorText = await page.locator("text=בחרו קומה").first().isVisible().catch(() => false);
    const hasCanvas = await page.locator("canvas").first().isVisible().catch(() => false);

    // At least one indicator of the Leonardo flow being active
    expect(hasFloorText || hasCanvas).toBeTruthy();

    // Let demo video show the 3D scene
    await page.waitForTimeout(5000);
  });
});
