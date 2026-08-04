import { test, expect } from "@playwright/test";

test.describe("Admin — Employee Management", () => {
  test("loads employees page with worker cards", async ({ page }) => {
    await page.goto("/admin/employees");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    // Page title
    await expect(page.locator("h1:has-text('עובדים')")).toBeVisible();
    await expect(page.locator("text=עובדים רשומים")).toBeVisible();

    // Stats row
    await expect(page.locator("text=זמינים")).toBeVisible();
    await expect(page.locator("text=בעבודה")).toBeVisible();

    // Worker cards visible (at least one name)
    await expect(page.locator("text=מריה גונזלס")).toBeVisible();
  });

  test("clicking a worker shows detail panel", async ({ page }) => {
    await page.goto("/admin/employees");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    // Click first worker card
    await page.locator("text=מריה גונזלס").click();
    await page.waitForTimeout(500);

    // Detail panel shows
    await expect(page.locator("text=מיומנויות")).toBeVisible();
    await expect(page.locator("text=ביצועים")).toBeVisible();
    await expect(page.locator("text=שנה סטטוס")).toBeVisible();
  });

  test("skill tags are displayed correctly", async ({ page }) => {
    await page.goto("/admin/employees");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    // Skill tags visible
    await expect(page.locator("text=ניקיון").first()).toBeVisible();
  });

  test("can change employee status", async ({ page }) => {
    await page.goto("/admin/employees");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    // Click a worker
    await page.locator("text=מריה גונזלס").click();
    await page.waitForTimeout(500);

    // Status buttons visible
    await expect(page.locator("button:has-text('לא בשירות')")).toBeVisible();
  });
});
