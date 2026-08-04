import { test, expect } from "@playwright/test";

/**
 * DEMO 03: General Booking Flow
 * Shows the full booking journey: choice screen → 3D map loads successfully.
 * Marketing usage: Core product demo, tech showcase.
 */
test.describe("Demo 03 — General Booking Flow", () => {
  test("booking starts with property selection choices", async ({ page }) => {
    await page.goto("/book/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1500);

    // Choice screen visible
    await expect(page.locator("text=מפה תלת מימדית").first()).toBeVisible();
    await expect(page.locator("text=המיקום שלי").first()).toBeVisible();
    await expect(page.locator("text=חיפוש כתובת").first()).toBeVisible();

    // Wait to show the nice UI
    await page.waitForTimeout(1500);

    // Click 3D map option
    await page.locator("text=מפה תלת מימדית").click();
    await page.waitForTimeout(4000); // Wait for dynamic import + map load

    // Map container should be showing (MapLibre renders into a div)
    await expect(page.locator("text=בחרו את הבניין שלכם").first()).toBeVisible();

    // City buttons should be visible (proves map UI loaded)
    await expect(page.locator("text=תל אביב").first()).toBeVisible();
    await expect(page.locator("text=רמת גן").first()).toBeVisible();

    // The "locate me" button should be visible
    await expect(page.locator("text=המיקום שלי").first()).toBeVisible();

    // No console errors about MIME type (map loaded successfully)
    // Wait for map animations to play for the video
    await page.waitForTimeout(4000);
  });

  test("3D map loads without MIME type errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error" && msg.text().includes("MIME")) {
        errors.push(msg.text());
      }
    });

    await page.goto("/book/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1500);

    // Click 3D map
    await page.locator("text=מפה תלת מימדית").click();
    await page.waitForTimeout(5000);

    // Verify no MIME type errors occurred
    const mimeErrors = errors.filter((e) => e.includes("MIME") || e.includes("module script"));
    expect(mimeErrors).toHaveLength(0);
  });
});
