import { test, expect } from "@playwright/test";

/**
 * DEMO 05: Admin Dashboard
 * Shows the operations dashboard with KPIs, live feed, and quick actions.
 * Marketing usage: Operations management demo.
 */
test.describe("Demo 05 — Admin Dashboard", () => {
  test("dashboard with animated KPIs, live feed, and worker status", async ({ page }) => {
    await page.goto("/admin");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(3000); // Wait for store init + animations

    // Dashboard title
    await expect(page.locator("h1").first()).toBeVisible();

    // KPI cards should be animated in
    await expect(page.locator("text=הזמנות היום").first()).toBeVisible();
    await expect(page.locator("text=הכנסות החודש").first()).toBeVisible();

    // Live feed
    await expect(page.locator("text=פעילות חיה").first()).toBeVisible();

    // Wait to show all animations complete
    await page.waitForTimeout(2000);

    // Recent bookings
    await expect(page.locator("text=הזמנות אחרונות").first()).toBeVisible();

    // Quick actions
    await expect(page.locator("text=פעולות מהירות").first()).toBeVisible();

    await page.waitForTimeout(2000);
  });
});
