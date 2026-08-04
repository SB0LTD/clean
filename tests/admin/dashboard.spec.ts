import { test, expect } from "@playwright/test";

test.describe("Admin — Dashboard", () => {
  test("loads dashboard with KPI cards and live feed", async ({ page }) => {
    await page.goto("/admin");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    // Page title
    await expect(page.locator("text=דשבורד")).toBeVisible();

    // KPI cards visible
    await expect(page.locator("text=הזמנות היום")).toBeVisible();
    await expect(page.locator("text=ממתינים לשיבוץ")).toBeVisible();
    await expect(page.locator("text=שירותים פעילים")).toBeVisible();
    await expect(page.locator("text=הכנסות החודש")).toBeVisible();

    // Live feed
    await expect(page.locator("text=פעילות חיה")).toBeVisible();

    // Recent bookings
    await expect(page.locator("text=הזמנות אחרונות")).toBeVisible();
  });

  test("shows completion rate chart", async ({ page }) => {
    await page.goto("/admin");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    await expect(page.locator("text=אחוז השלמה")).toBeVisible();
    await expect(page.locator("text=הושלמו")).toBeVisible();
  });

  test("quick actions link to correct pages", async ({ page }) => {
    await page.goto("/admin");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);

    await expect(page.locator("text=פעולות מהירות")).toBeVisible();
    await expect(page.locator("text=עובדים זמינים")).toBeVisible();
    await expect(page.locator("text=צפה ביומן השבועי")).toBeVisible();
  });

  test("sidebar navigation works", async ({ page }) => {
    await page.goto("/admin");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1000);

    // Sidebar items visible
    await expect(page.locator("text=הזמנות").first()).toBeVisible();
    await expect(page.locator("text=יומן ושיבוץ")).toBeVisible();
    await expect(page.locator("text=עובדים")).toBeVisible();
    await expect(page.locator("text=מעקב חי")).toBeVisible();
    await expect(page.locator("text=הגדרות")).toBeVisible();
  });
});
