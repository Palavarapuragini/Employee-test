import { test, expect } from "@playwright/test";
import login from "../pages/login.js";
import Dashboad from "../pages/Dashboard.js";
import AddEmployee from "../pages/AddEmployee.js";

const data = [
  { username: "admin@test.com", password: "admin123" },
  { username: "hr@test.com", password: "hr1234" },
];
for (const datainput of data) {
  test.only(`login ${datainput.username}`, async ({ page }) => {
    page.on("dialog", async (dialog) => {
      await dialog.accept();
    });

    const Dboad = new Dashboad(page);
    await Dboad.goto();
    await Dboad.loginpage(datainput.username, datainput.password);
    await page.waitForURL("**/dashboard");
    const loggedIn = await page.evaluate(() =>
      localStorage.getItem("loggedIn"),
    );
    console.log("loggedIn =", loggedIn);
    await page.context().storageState({
      path: "state.json",
    });

    await page.pause();
  });
}

//test.use({
//storageState: "state.json",
//});

test("before and after add employee", async ({ page }) => {
  const Dboad = new Dashboad(page);
  await Dboad.goto();
  await Dboad.loginpage("admin@test.com", "admin123");
  const countOfEmployee = await Dboad.employeeDeatils();
  console.log("Before Add employee", +countOfEmployee);
  await expect(page.locator("h1").nth(1)).toHaveText(
    countOfEmployee.toString(),
  );
  await page.pause();
  Dboad.Addemployee();
  const Addemp = new AddEmployee(page);
  await Addemp.addemployee(
    "Ishan",
    "Ishan@gmail.com",
    "IT",
    "CEO",
    "/Users/vamshigattu/Downloads/testfile.docx",
  );
  const countOfEmployeeAferAdd = await Dboad.employeeDeatils();
  console.log("After Add employee", +countOfEmployeeAferAdd);
});
