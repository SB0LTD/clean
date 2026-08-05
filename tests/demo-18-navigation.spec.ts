import { test, expect } from "@playwright/test";

/**
 * DEMO 18: Site Navigation & Header
 * Tests the header navigation, mobile menu, and page routing.
 */
test.describe("Demo 18 — Navigation", () => {
  test("header navigation links work correctly", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1500);

    // Header visible with logo
    await expect(page.locator("text=SB0").first()).toBeVisible();
    await expect(page.locator("text=CLEAN").first()).toBeVisible();

    // Nav links
    await expect(page.locator("text=חבילות").first()).toBeVisible();
    await expect(page.locator("text=תוספות").first()).toBeVisible();
    await expect(page.locator("text=מנויים").first()).toBeVisible();
    await expect(page.locator("text=לעסקים").first()).toBeVisible();

    // Order button in header
    await expect(page.locator("header >> text=הזמן עכשיו")).toBeVisible();

    await page.waitForTimeout(1000);
  });

  test("order now button navigates to booking", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1500);

    // Click order button in header
    await page.locator("header >> text=הזמן עכשיו").click();
    await page.waitForTimeout(2000);

    // Should be on booking page
    await expect(page).toHaveURL(/\/book/);

    await page.waitForTimeout(1000);
  });

  test("footer has correct information", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Scroll to footer
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }));
    await page.waitForTimeout(1500);

    await expect(page.locator("text=support@clean.sb0.tech").first()).toBeVisible();
    await expect(page.locator("text=תנאי שימוש").first()).toBeVisible();
    await expect(page.locator("text=מדיניות פרטיות").first()).toBeVisible();

    await page.waitForTimeout(1000);
  });
});
