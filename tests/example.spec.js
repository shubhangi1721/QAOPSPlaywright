// @ts-check
import { test, expect } from "@playwright/test";
import { promises } from "node:dns";
import { title } from "node:process";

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

test("HandleChildWindow", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const link = page.locator("[href*='documents-request']");

  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    link.click(),
  ]);

  const textlink = await newPage.locator("[class*='red']").textContent();
  await console.log(textlink);
});

test("e2e", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.locator("#userEmail").fill("pashubhangi@gmail.com");
  await page.locator("#userPassword").fill("Nanda@232");
  await page.locator("login").click();

  const listProducts = await page.locator("div.card-body");
  const titles = await page.locator("div.card-body b").allTextContents();
  console.log(titles);

  const count = listProducts.count();
  console.log(count); //execute all 3 Tests
});
