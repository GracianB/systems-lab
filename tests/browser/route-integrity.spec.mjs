import { test, expect } from "@playwright/test";

test("Intelligent Home returns to the exhibition index", async ({ page }) => {
  await page.goto("/exhibition/intelligent-home.html");
  const back = page.locator('a[href="./index.html"]');
  await expect(back).toHaveCount(1);
  await back.click();
  await expect(page).toHaveURL(/\/exhibition\/(?:index\.html)?$/);
  await expect(page.locator("h1")).toBeVisible();
});

test("exhibition rooms keep working relative back links", async ({ page }) => {
  for (const path of [
    "/exhibition/broken-network.html",
    "/exhibition/customer-success-lab.html",
    "/exhibition/synapse-lens.html"
  ]) {
    await page.goto(path);
    const back = page.locator('a[href="./index.html"]');
    await expect(back).toHaveCount(1);
    await back.click();
    await expect(page).toHaveURL(/\/exhibition\/(?:index\.html)?$/);
  }
});
