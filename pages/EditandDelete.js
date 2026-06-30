class EditandDelete {
  constructor(page) {
    this.page = page;
    this.lastEmployee = page.locator("//tbody/tr");
    this.countOfLastestEmployee = page.locator("//tbody/tr/td[1]");
    this.updateEmployee = page.getByRole("button");
    this.searchEmployee = page.getByPlaceholder("Search employee...");
  }
  async editEmployee(name) {
    await this.page.waitForSelector("//tbody/tr");
    const countEmployee = await this.countOfLastestEmployee.count();
    console.log(countEmployee);
    for (let i = 0; i < countEmployee; i++) {
      let getname = await this.lastEmployee
        .nth(i)
        .locator("td")
        .first()
        .textContent();
      if (getname == name) {
        await this.lastEmployee
          .nth(i)
          .locator("td")
          .last()
          .getByRole("button", { name: "Edit" })
          .click();
        break;
      }
    }
    await this.page.locator("input[value='sdfsdf']").fill("testing");
    await this.updateEmployee.click();
  }

  async DeleteEmployee(Dname) {
    await this.page.waitForSelector("//tbody/tr");
    const countEmployee = await this.countOfLastestEmployee.count();
    console.log(countEmployee);
    for (let i = 0; i < countEmployee; i++) {
      let getname = await this.lastEmployee
        .nth(i)
        .locator("td")
        .first()
        .textContent();
      if (getname == Dname) {
        await this.lastEmployee
          .nth(i)
          .locator("td")
          .last()
          .getByRole("button", { name: "Delete" })
          .click();
        break;
      }
    }
  }

  async editEmployeeBySearch(name) {
    await this.searchEmployee.fill(name);

    const row = this.page.locator("tbody tr").filter({
      has: this.page.locator("td", { hasText: name }),
    });
    aszCDX;

    await row.locator("button", { hasText: "Edit" }).click();
  }
}

export default EditandDelete;
