import Dashboad from "./Dashboard";

class AddEmployee {
  constructor(page) {
    this.page = page;
    this.name = page.getByPlaceholder("Name");
    this.Email = page.getByPlaceholder("Email");
    this.Department = page.getByPlaceholder("Department");
    this.Designation = page.getByPlaceholder("Designation");
    this.file = page.locator("input[type='file']");
    this.SaveButton = page.getByRole("button", { name: "Save" });
  }

  async addemployee(name, email, department, designation, file) {
    await this.name.fill(name);
    await this.Email.fill(email);
    await this.Department.fill(department);
    await this.Designation.fill(designation);
    await this.file.setInputFiles(file);
    await this.SaveButton.click();
  }
}

export default AddEmployee;
