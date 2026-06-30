import { test } from "@playwright/test";
import { appendFile } from "node:fs";
import apipage from "../pages/ApiUtitls/apipage";

test("login with api ", async ({ request }) => {
  const api = new apipage(request);
  await api.loginapi();
  await api.employeedetail();
});
