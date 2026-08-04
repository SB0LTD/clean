import { test, expect } from "@playwright/test";

/**
 * DEMO 07: Admin Employee Management
 * Shows worker cards, skills, performance metrics, and status management.
 * Marketing usage: Team management demo.
 */
test.describe("Demo 07 — Admin Employees", () => {
  test("employee grid with skills and detail panel", async ({ page }) => {
    await page.goto("/admin/employees");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(3000);

    // Page loaded
    await expect(page.locator("h1").first()).toContainText("עובדים");

    // Stats row
    await expect(page.locator("text=זמינים").first()).toBeVisible();

    // Worker cards
    await expect(page.locator("text=מריה גונזלס").first()).toBeVisible();
    await page.waitForTimeout(1500);

    // Click a worker to show detail
    await page.locator("text=מריה גונזלס").first().click();
    await page.waitForTimeout(1500);

    // Detail panel
    await expect(page.locator("text=מיומנויות").first()).toBeVisible();
    await expect(page.locator("text=ביצועים").first()).toBeVisible();

    await page.waitForTimeout(2000);
  });
});
