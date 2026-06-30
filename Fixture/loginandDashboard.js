import { test as base } from "@playwright/test";

import login from "../pages/login";
import Dashboard from "../pages/Dashboard";

export const test = base.extend({
  login: async ({ page }, use) => {
    await use(new login(page));
  },

  dashboard: async ({ page }, use) => {
    await use(new Dashboard(page));
  },
});
