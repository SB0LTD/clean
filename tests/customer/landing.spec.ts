import { test, expect } from "@playwright/test";

test.describe("Customer — Landing Page", () => {
  test("loads the landing page with hero, packages, and CTA", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");

    // Hero is visible
    await expect(page.locator("text=שירותי ניקיון פרימיום")).toBeVisible();
    await expect(page.locator("text=הזמן עכשיו")).toBeVisible();
    await expect(page.locator("text=הזמנה תוך 60 שניות")).toBeVisible();

    // Logo visible
    await expect(page.locator('img[alt="SB0"]').first()).toBeVisible();

    // Scroll to packages section
    await page.locator("#packages").scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);

    // Packages visible
    await expect(page.locator("text=Classic")).toBeVisible();
    await expect(page.locator("text=Premium")).toBeVisible();
    await expect(page.locator("text=Deluxe")).toBeVisible();
    await expect(page.locator("text=Master")).toBeVisible();

    // Plans visible
    await page.locator("#plans").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await expect(page.locator("text=מנויים ותכניות")).toBeVisible();
  });

  test("Leonardo banner shows 10% discount", async ({ page }) => {
    await page.goto("/");
    await page.locator("text=בלעדי לדיירי מגדל לאונרדו").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);

    await expect(page.locator("text=10%")).toBeVisible();
    await expect(page.locator("text=הנחה בביקור הראשון")).toBeVisible();
  });

  test("navigates to Leonardo page", async ({ page }) => {
    await page.goto("/leonardo");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(500);

    await expect(page.locator("text=שירותי ניקיון פרימיום")).toBeVisible();
    await expect(page.locator("text=למגדל לאונרדו")).toBeVisible();
    await expect(page.locator("text=10%")).toBeVisible();
  });
});
