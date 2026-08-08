// @ts-check
import { test, expect } from "@playwright/test";
import { promises } from "node:dns";

test("first TC", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const dropdown = page.locator("select.form-control");
  const blinktext = page.locator("[href*='techsmarthire.com/']");
  await dropdown.selectOption("Teacher");
  await page.locator(".checkmark").nth(1).click();
  await page.locator("#okayBtn").click();
  await expect(page.locator(".checkmark").last()).toBeChecked();
  console.log(await page.locator(".checkmark").last().isChecked());
  await page.locator("#terms").click();
  await expect(page.locator("#terms")).toBeChecked();
  console.log(await page.locator("#terms").isChecked());
  await expect(page.locator("#terms")).toBeChecked();
  await expect(blinktext).toHaveAttribute("class", "blinkingText");
});

test.only("HandleChildWindow", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const link = page.locator("[href*='documents-request']");

  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    link.click(),
  ]);

  const text = await newPage.locator("[class*='red']").textContent();
  await console.log(text);
});
