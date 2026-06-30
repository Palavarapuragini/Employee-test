import { test, expect } from "@playwright/test";
import login from "../pages/login.js";
import Dashboad from "../pages/Dashboard.js";
import EditandDelete from "../pages/EditandDelete.js";

test.use({
  storageState: "state.json",
});
test("Edit Employee", async ({ page }) => {
  await page.goto("http://localhost:5173/dashboard");
  const Dboad = new Dashboad(page);
  await Dboad.employeeList();
  await page.pause();
  const EditandD = new EditandDelete(page);
  await EditandD.editEmployeeBySearch("John Smith");
});
