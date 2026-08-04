import { Page } from "@playwright/test";

/**
 * Wait for page to be fully loaded and hydrated
 */
export async function waitForHydration(page: Page) {
  await page.waitForLoadState("domcontentloaded");
  await page.waitForTimeout(500); // Allow React hydration
}

/**
 * Navigate and wait for stable render
 */
export async function navigateTo(page: Page, path: string) {
  await page.goto(path);
  await waitForHydration(page);
}

/**
 * Click an element and wait for any animations to settle
 */
export async function clickAndWait(page: Page, selector: string, timeout = 300) {
  await page.click(selector);
  await page.waitForTimeout(timeout);
}
