import { test, expect } from "@playwright/test";
// playwright codegen

test.beforeEach(async ({ page }) => {
  await page.goto("https://www.err.ee/");
  await expect(
    page.getByRole("navigation", { name: "ERR peamenüü" })
  ).toBeVisible();

  await page.getByRole("button", { name: "Nõustun kõigi küpsistega" }).click();
});

test("ERR otsing", async ({ page }) => {
  await page.getByRole("textbox", { name: "Otsingufraas" }).click();
  await page
    .getByRole("textbox", { name: "Otsingufraas" })
    .fill(`filmisaade pöff`);

  await page.getByRole("button", { name: "Otsi" }).click();
  await expect(
    page.getByRole("navigation", { name: "ERR peamenüü" })
  ).toBeVisible();

  await expect(
    page.getByText(
      'Filmisaade "PÖFFi kaheksa ja pool" avab ukse kinokunsti homsesse päeva 31.10.25'
    )
  ).toBeVisible();
});

test("Rubriigi vahetus", async ({ page }) => {
  await page.getByRole("link", { name: "Majandus", exact: true }).click();
  await expect(
    page.getByRole("navigation", { name: "ERR peamenüü" })
  ).toBeVisible();

  await expect(
    page.getByText("Ekspress Grupp kasvatas nii käivet kui kasumit 31.10.25")
  ).toBeVisible();
});

test("Artikli pealkiri ilmub korrektselt", async ({ page }) => {
  await page.getByText("OTSERiik loobus Pärnumaa").click();
  await expect(
    page.locator("h1").filter({ hasText: "Riik loobus Pärnumaa kalurite" })
  ).toBeVisible();
});
