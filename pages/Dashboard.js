import login from "./login";

class Dashboad extends login {
  constructor(page) {
    super(page);
    this.page = page;
    this.noOfEmployee = page.locator("h1");
    this.lastestEmployee = page.locator("//tbody/tr[1]/td[1]");
    this.countOfLastestEmployee = page.locator("//tbody/tr/td[1]");
    this.AddEmployee = page.getByRole("button", { name: "Add Employee" });
    this.editEmoployee = page.getByRole("button", { name: "Employee List" });
    this.logoutButton = page.getByRole("button", { name: "Logout" });
  }

  async employeeDeatils() {
    // const NoOfEmployee = await this.noOfEmployee.nth(1).textContent();
    //eturn NoOfEmployee;
    const name = await this.lastestEmployee.textContent();

    const countEmployee = await this.countOfLastestEmployee.count();
    return countEmployee;
  }

  async Addemployee() {
    await this.AddEmployee.click();
  }
  async employeeList() {
    await this.editEmoployee.click();
  }

  async logout() {
    await this.loginButton.click();
  }
}

export default Dashboad;
