import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("the existing catalogue hosts four real decision paths", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?lang=it");
  const studio = page.locator("#decision-studio");
  await expect(page.locator("html")).toHaveAttribute("lang","it");
  await expect(studio.getByRole("heading",{name:"Il tavolo delle decisioni"})).toBeVisible();
  await expect(page.locator(".product-tile")).toHaveCount(8);
  await expect(page.locator("[data-product-search]")).toHaveAttribute("placeholder", /Cerca/);
  const rotate = studio.getByRole("slider",{name:"Angolo dell’anello"});
  await rotate.fill("95");
  await expect(studio.getByRole("button",{name:"Data Analytics"})).toHaveAttribute("aria-pressed","true");
  await page.locator("[data-set-lang=en]").click();
  await expect(studio.getByRole("heading",{name:"The decision desk"})).toBeVisible();
  await studio.getByRole("slider",{name:"Valid records"}).fill("120");
  await expect(studio.locator(".decision-advice")).toContainText("Publish with the denominator");
  await studio.getByRole("button",{name:"AI & Automation"}).click();
  await studio.getByRole("slider",{name:"Available review minutes"}).fill("0");
  await expect(studio.locator(".decision-advice")).toContainText("capacity is short");
  await studio.getByRole("button",{name:"Product Management"}).click();
  await studio.getByRole("slider",{name:"Sprint capacity"}).fill("3");
  await expect(studio.locator(".decision-advice")).toContainText("exceeds capacity");
  const scan = await new AxeBuilder({page}).include("#decision-studio").analyze();
  expect(scan.violations).toEqual([]);
});

test("the interview supports all three formats and restores keyboard focus", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?lang=en");
  const studio = page.locator("#decision-studio");
  await studio.getByRole("button",{name:"Product Management"}).click();
  const launch = studio.getByRole("button",{name:"Interview mode"});
  const modal = page.locator("#decision-tour");
  await launch.click();
  await modal.getByRole("button",{name:/90 seconds/}).click();
  await expect(modal.getByRole("heading",{name:"PROJECT OHANA"})).toBeVisible();
  await expect(modal.getByRole("timer")).toHaveText(/1:(30|29)/);
  await modal.getByRole("button",{name:"Pause clock"}).click();
  await expect(modal.getByRole("button",{name:"Resume clock"})).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(modal.getByRole("button",{name:"Finish"})).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(launch).toBeFocused();
  await launch.click();
  await modal.getByRole("button",{name:/5 minutes/}).click();
  await expect(modal.getByText("Interview discussion")).toBeVisible();
  await page.keyboard.press("Escape");
  await launch.click();
  await modal.getByRole("button",{name:"Free exploration"}).click();
  await expect(modal.getByRole("timer")).toHaveCount(0);
  await expect(modal.getByRole("link",{name:/Pinned source/})).toHaveAttribute("href", /\/tree\/[a-f0-9]{40}$/);
  await page.keyboard.press("Escape");
});

test("the 3D atlas highlights the same destination that has keyboard focus", async ({page}) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/?lang=es");
  const map = page.locator("#cover-atlas");
  await expect(map.getByText("Mapa de experiencias")).toBeVisible();
  for (const id of ["juegos","vortex-live","aigoritmo","cs"]) {
    const route = map.locator('a[href="#' + id + '"]');
    await route.focus();
    await expect(map).toHaveAttribute("data-active-route",id);
  }
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#cs$/);
  await expect(page.locator("#lab-field")).toHaveAttribute("data-motion","static");
});

test("the mobile atlas explains and opens the numbered routes", async ({page}) => {
  await page.setViewportSize({width: 360, height: 800});
  await page.goto("/?lang=it");
  const map = page.getByRole("navigation", {name: "Mappa delle esperienze"});
  await expect(map).toHaveAccessibleDescription(/quattro percorsi/);
  await expect(map.locator(".cover-node i")).toHaveText(["01", "02", "03", "04"]);
  await expect(page.locator("#lab-field")).toHaveAttribute("data-motion", "static");
  const guide = await map.locator("#atlas-guide").boundingBox();
  const firstLink = await map.getByRole("link").first().boundingBox();
  expect(guide.y + guide.height).toBeLessThan(firstLink.y);
  await map.getByRole("link").first().click();
  await expect(page).toHaveURL(/#juegos$/);
});

for (const [locale, title, interview, free] of [
  ["es", "Del software a las personas.", "Modo entrevista", /exploración libre/i],
  ["en", "From software to people.", "Interview mode", /free exploration/i],
  ["it", "Dal software alle persone.", "Modalità colloquio", /esplorazione libera/i]
]) {
  test(`ecosystem links and interview keyboard route in ${locale}`, async ({page}) => {
    await page.emulateMedia({reducedMotion: "reduce"});
    await page.goto("/?lang=" + locale);
    const section = page.locator("#ecosistema");
    await expect(section.getByRole("heading", {name: title})).toBeVisible();
    await expect(section.getByRole("link", {name: /Professional Deck/}))
      .toHaveAttribute("href", "https://gracianb.github.io/professional-deck/");
    await expect(section.getByRole("link", {name: /Yoga Instructor/}))
      .toHaveAttribute("href", "https://gracianb.github.io/yoga-instructor/");
    const launch = page.locator("#decision-studio").getByRole("button", {name: interview});
    await launch.focus();
    await page.keyboard.press("Enter");
    const dialog = page.locator("#decision-tour");
    await dialog.getByRole("button", {name: free}).click();
    const stop = dialog.getByRole("heading", {level: 3});
    await expect(stop).toBeFocused();
    const first = await stop.textContent();
    await page.keyboard.press("ArrowRight");
    await expect(stop).not.toHaveText(first);
    await page.keyboard.press("Escape");
    await expect(launch).toBeFocused();
  });
}

test("the ecosystem passes accessibility checks in both themes", async ({page}) => {
  await page.goto("/?lang=it");
  for (const theme of ["dark", "light"]) {
    await page.locator("[data-set-theme=" + theme + "]").click();
    const scan = await new AxeBuilder({page}).include("#ecosistema").analyze();
    expect(scan.violations).toEqual([]);
  }
});
