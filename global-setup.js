// global-setup.js
import { chromium } from "@playwright/test";

export default async function globalSetup() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto("http://localhost:5173/");
  await page.locator("input[placeholder='Email']").fill("admi@test.com");
  await page.locator("input[placeholder='Password']").fill("admin123");

  await page.getByRole("button", { name: "Login" }).click();

  await page.context().storageState({ path: "auth.json" });

  await browser.close();
}
