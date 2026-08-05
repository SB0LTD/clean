import { test, expect } from "@playwright/test";

/**
 * DEMO 17: Admin Login
 * Tests the admin login page and authentication redirect.
 */
test.describe("Demo 17 — Admin Login", () => {
  test("admin login page renders with form", async ({ page }) => {
    await page.goto("/admin/login/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1500);

    // Login form elements
    await expect(page.locator("text=כניסה למערכת ניהול").first()).toBeVisible();
    await expect(page.locator("input[type='email']")).toBeVisible();
    await expect(page.locator("input[type='password']")).toBeVisible();
    await expect(page.locator("button[type='submit']")).toBeVisible();
    await expect(page.locator("text=התחבר").first()).toBeVisible();

    await page.waitForTimeout(1000);
  });

  test("admin pages redirect to login when not authenticated", async ({ page }) => {
    await page.goto("/admin/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(3000);

    // Should redirect to login or show auth loading
    const hasLogin = await page.locator("text=כניסה למערכת ניהול").first().isVisible().catch(() => false);
    const hasAuthLoading = await page.locator("text=מאמת הרשאות").first().isVisible().catch(() => false);
    const hasSpinner = await page.locator(".animate-spin").first().isVisible().catch(() => false);

    // At least one auth-related state should be visible
    expect(hasLogin || hasAuthLoading || hasSpinner).toBeTruthy();

    await page.waitForTimeout(1000);
  });

  test("login form shows error on invalid credentials", async ({ page }) => {
    await page.goto("/admin/login/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1500);

    // Fill invalid credentials
    await page.fill("input[type='email']", "invalid@test.com");
    await page.fill("input[type='password']", "wrongpassword");
    await page.click("button[type='submit']");

    await page.waitForTimeout(3000);

    // Error message should appear
    const hasError = await page.locator("text=שגויים").first().isVisible().catch(() => false);
    const hasErrorAlt = await page.locator("[class*='red']").first().isVisible().catch(() => false);
    expect(hasError || hasErrorAlt).toBeTruthy();

    await page.waitForTimeout(1000);
  });
});
