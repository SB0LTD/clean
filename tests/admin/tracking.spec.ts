import { test, expect } from "@playwright/test";

test.describe("Admin — Service Tracking", () => {
  test("loads tracking page with live indicator", async ({ page }) => {
    await page.goto("/admin/tracking");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    // Page title and live indicator
    await expect(page.locator("text=מעקב שירותים")).toBeVisible();
    await expect(page.locator("text=מעקב חי")).toBeVisible();
  });

  test("shows active services or empty state", async ({ page }) => {
    await page.goto("/admin/tracking");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    // Either active services are shown or empty state
    const hasActive = await page.locator("text=סמן כהושלם").or(page.locator("text=התחל שירות")).isVisible();
    const hasEmpty = await page.locator("text=אין שירותים פעילים כרגע").isVisible();

    expect(hasActive || hasEmpty).toBeTruthy();
  });

  test("completed today section visible", async ({ page }) => {
    await page.goto("/admin/tracking");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    await expect(page.locator("text=הושלמו היום")).toBeVisible();
  });
});

test.describe("Admin — Settings", () => {
  test("loads settings with tabs", async ({ page }) => {
    await page.goto("/admin/settings");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    // Page title
    await expect(page.locator("h1:has-text('הגדרות')")).toBeVisible();

    // Tabs
    await expect(page.locator("text=חבילות")).toBeVisible();
    await expect(page.locator("text=תוספות")).toBeVisible();
    await expect(page.locator("text=קופונים")).toBeVisible();
    await expect(page.locator("text=בניינים")).toBeVisible();
  });

  test("packages tab shows all packages", async ({ page }) => {
    await page.goto("/admin/settings");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    await expect(page.locator("text=Classic")).toBeVisible();
    await expect(page.locator("text=Premium")).toBeVisible();
    await expect(page.locator("text=Deluxe")).toBeVisible();
    await expect(page.locator("text=Master")).toBeVisible();
    await expect(page.locator("text=₪219")).toBeVisible();
    await expect(page.locator("text=₪799")).toBeVisible();
  });

  test("coupons tab shows all coupon codes", async ({ page }) => {
    await page.goto("/admin/settings");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    // Switch to coupons tab
    await page.locator("button:has-text('קופונים')").click();
    await page.waitForTimeout(300);

    await expect(page.locator("text=SB0FREE")).toBeVisible();
    await expect(page.locator("text=SB0ICITY")).toBeVisible();
    await expect(page.locator("text=SB0LEO")).toBeVisible();
    await expect(page.locator("text=100%")).toBeVisible();
    await expect(page.locator("text=20%")).toBeVisible();
    await expect(page.locator("text=10%").first()).toBeVisible();
  });

  test("buildings tab shows Leonardo", async ({ page }) => {
    await page.goto("/admin/settings");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    // Switch to buildings tab
    await page.locator("button:has-text('בניינים')").click();
    await page.waitForTimeout(300);

    await expect(page.locator("text=מגדל לאונרדו")).toBeVisible();
    await expect(page.locator("text=37 קומות")).toBeVisible();
  });
});
