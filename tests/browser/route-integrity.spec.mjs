import { test, expect } from "@playwright/test";

test("Intelligent Home returns to the exhibition index", async ({ page }) => {
  await page.goto("/exhibition/intelligent-home.html");
  const back = page.getByRole("link", { name: "← Exhibition" });
  await expect(back).toHaveAttribute("href", "./index.html");
  await back.click();
  await expect(page).toHaveURL(/\/exhibition\/(?:index\.html)?$/);
  await expect(page.locator("h1")).toBeVisible();
});

test("exhibition rooms keep working relative back links", async ({ page }) => {
  for (const [path, name] of [
    ["/exhibition/broken-network.html", "← Exhibition"],
    ["/exhibition/customer-success-lab.html", "← Louvre"],
    ["/exhibition/synapse-lens.html", "← Studio"]
  ]) {
    await page.goto(path);
    const back = page.getByRole("link", { name });
    await expect(back).toHaveAttribute("href", "./index.html");
    await back.click();
    await expect(page).toHaveURL(/\/exhibition\/(?:index\.html)?$/);
  }
});
