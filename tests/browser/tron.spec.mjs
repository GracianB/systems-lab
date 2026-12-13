import {test, expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const [locale,name] of [["es","Empezar"],["en","Start"],["it","Inizia"]]) {
  test("TRON completes a localized recruiter scenario in " + locale, async ({page}) => {
    const tronRequests = [];
    page.on("request", r => { if (new URL(r.url()).pathname.includes("/tron/")) tronRequests.push(r.url()); });
    await page.goto("/?lang=" + locale);
    await expect(page.locator("#recruiter-route")).toHaveAttribute("href", "./tron/?lang=" + locale);
    expect(tronRequests).toEqual([]);
    await page.locator("#recruiter-route").click();
    await expect(page.locator("html")).toHaveAttribute("lang",locale);
    await page.locator("#track").selectOption("pricing");
    await page.getByRole("button",{name,exact:true}).click();
    await expect(page.getByRole("timer")).toHaveText(/1:(30|29|28)/);
    await expect(page.getByRole("heading",{level:2})).toBeFocused();
    await expect(page.locator("#actions")).toBeHidden();
    await page.locator("#pause").click();
    const paused = await page.getByRole("timer").textContent();
    await page.locator("#next").click();
    await expect(page.locator("#next")).toBeDisabled();
    await page.locator("#actions button").first().click();
    const first = await page.getByRole("status").textContent();
    await page.locator("#actions button").last().focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("status")).not.toHaveText(first);
    await page.locator("#next").click();
    await expect(page.getByRole("timer")).toHaveText(paused);
    await expect(page.locator("#source")).toHaveAttribute("href",/revops-studio\/tree\/[a-f0-9]{40}$/);
    await expect(page.locator("#deck")).toBeVisible();
    await expect(page.locator("#yoga")).toBeVisible();
    await page.locator("#reset").click();
    await expect(page.locator("#track")).toBeFocused();
  });
}

test("TRON stays in bounds and passes the accessibility scan at 320px", async ({page}) => {
  await page.setViewportSize({width:320,height:780});
  await page.goto("/tron/?lang=it");
  await expect(page.locator("#track option")).toHaveCount(5);
  await page.locator("#start").click();
  await page.locator("#next").click();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
});
