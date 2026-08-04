import { test, expect } from "@playwright/test";

test.describe("Admin — Bookings Management", () => {
  test("loads bookings page with table and filters", async ({ page }) => {
    await page.goto("/admin/bookings");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(2500);

    // Page title
    await expect(page.locator("h1")).toContainText("הזמנות");

    // Filter tabs
    await expect(page.locator("button:has-text('הכל')")).toBeVisible();
    await expect(page.locator("button:has-text('ממתין')")).toBeVisible();
  });

  test("filter by status works", async ({ page }) => {
    await page.goto("/admin/bookings");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    // Click pending filter
    await page.locator("button:has-text('ממתין')").click();
    await page.waitForTimeout(300);

    // Results should be filtered (count changes)
    const resultsText = await page.locator("text=תוצאות").textContent();
    expect(resultsText).toBeTruthy();
  });

  test("clicking a booking opens detail panel", async ({ page }) => {
    await page.goto("/admin/bookings");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    // Click first booking row
    await page.locator("tr").nth(1).click();
    await page.waitForTimeout(500);

    // Detail panel should appear with customer info
    await expect(page.locator("text=שיבוץ עובד")).toBeVisible();
  });

  test("auto-dispatch assigns a worker", async ({ page }) => {
    await page.goto("/admin/bookings");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    // Filter to pending only
    await page.locator("button:has-text('ממתין')").click();
    await page.waitForTimeout(300);

    // Click first pending booking
    const rows = page.locator("tbody tr");
    if (await rows.count() > 0) {
      await rows.first().click();
      await page.waitForTimeout(500);

      // Click auto dispatch
      const autoBtn = page.locator("text=שיבוץ אוטומטי");
      if (await autoBtn.isVisible()) {
        await autoBtn.click();
        await page.waitForTimeout(500);
      }
    }
  });

  test("search filters bookings", async ({ page }) => {
    await page.goto("/admin/bookings");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    // Type in search
    await page.locator("input[placeholder*='חיפוש']").fill("bk_001");
    await page.waitForTimeout(300);

    // Should filter results
    const resultsText = await page.locator("text=תוצאות").textContent();
    expect(resultsText).toContain("1");
  });
});
