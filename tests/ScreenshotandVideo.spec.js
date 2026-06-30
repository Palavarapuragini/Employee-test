import { test } from "@playwright/test";

test.use("login page", {
  storageState: "state.json",
});

test("screenshot", async ({ page }) => {
  await page.goto("http://localhost:5173/dashboard");
  await page.screenshot({ path: "screenshot_01.png" });
});
