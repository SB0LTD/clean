import { test, expect } from "@playwright/test";

/**
 * DEMO 12: Payment Success & Cancel Pages
 * Shows the payment callback pages that users land on after SB0Pay.
 * Marketing usage: Payment UX demo.
 */
test.describe("Demo 12 — Payment Flows", () => {
  test("payment success page with booking confirmation", async ({ page }) => {
    await page.goto("/book/success");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(2000);

    // Success state (either confirming or showing result)
    const hasConfirmation = await page.locator("text=ההזמנה אושרה").first().isVisible().catch(() => false);
    const hasVerifying = await page.locator("text=מאמת את התשלום").first().isVisible().catch(() => false);
    expect(hasConfirmation || hasVerifying).toBeTruthy();

    await page.waitForTimeout(2000);
  });

  test("payment cancel page with retry option", async ({ page }) => {
    await page.goto("/book/cancel");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(2000);

    await expect(page.locator("text=התשלום בוטל").first()).toBeVisible();
    await expect(page.locator("text=נסו שוב").first()).toBeVisible();

    await page.waitForTimeout(1500);
  });
});
