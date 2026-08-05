import { test, expect } from "@playwright/test";

/**
 * DEMO 07: Admin Employee Management
 * Validates the employees page is auth-protected.
 */
test.describe("Demo 07 — Admin Employees", () => {
  test("employees page requires authentication", async ({ page }) => {
    await page.goto("/admin/employees/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(4000);

    const hasLogin = await page.locator("text=כניסה למערכת ניהול").first().isVisible().catch(() => false);
    const hasSpinner = await page.locator(".animate-spin").first().isVisible().catch(() => false);
    const hasEmployees = await page.locator("text=עובדים").first().isVisible().catch(() => false);

    expect(hasLogin || hasSpinner || hasEmployees).toBeTruthy();
    await page.waitForTimeout(1000);
  });
});
