import { test, expect } from "@playwright/test";

/**
 * DEMO 13: Legal & Compliance Pages
 * Validates privacy policy, terms of service, cookie consent, and accessibility.
 */
test.describe("Demo 13 — Legal & Compliance", () => {
  test("privacy policy page loads with all required sections", async ({ page }) => {
    await page.goto("/privacy/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1000);

    await expect(page.locator("h1").first()).toContainText("מדיניות פרטיות");
    await expect(page.locator("text=516360534").first()).toBeVisible();
    await expect(page.locator("text=אס. בי. זירו").first()).toBeVisible();
    await expect(page.locator("text=זכויותיכם").first()).toBeVisible();
    await expect(page.locator("text=עוגיות").first()).toBeVisible();
  });

  test("terms of service page loads with business details", async ({ page }) => {
    await page.goto("/terms/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1000);

    await expect(page.locator("h1").first()).toContainText("תנאי שימוש");
    await expect(page.locator("text=516360534").first()).toBeVisible();
    await expect(page.locator("text=ביטולים").first()).toBeVisible();
    await expect(page.locator("text=SB0Pay").first()).toBeVisible();
  });

  test("cookie consent banner appears on first visit", async ({ page }) => {
    // Clear cookies/storage to simulate first visit
    await page.context().clearCookies();
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(3000); // Cookie banner has 2s delay

    await expect(page.locator("text=שימוש בעוגיות").first()).toBeVisible();
    await expect(page.locator("text=אישור הכל").first()).toBeVisible();
    await expect(page.locator("text=חיוניות בלבד").first()).toBeVisible();
  });

  test("accessibility widget is present and opens", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1000);

    // Accessibility button visible (bottom-left)
    const a11yBtn = page.locator("button[aria-label='הצהרת נגישות']");
    await expect(a11yBtn).toBeVisible();

    // Click to open
    await a11yBtn.click();
    await page.waitForTimeout(500);

    // Statement panel opens
    await expect(page.locator("text=נגישות").first()).toBeVisible();
    await expect(page.locator("text=WCAG").first()).toBeVisible();
  });
});
