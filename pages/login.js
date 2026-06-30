class login {
  constructor(page) {
    this.page = page;
    this.email = page.locator("input[placeholder='Email']");
    this.password = page.locator("input[placeholder='Password']");
    this.loginButton = page.getByRole("button");
  }

  async goto() {
    await this.page.goto("http://localhost:5173/");
  }

  async loginpage(useremail, Password) {
    await this.email.fill(useremail);
    await this.password.fill(Password);
    await this.loginButton.click();
  }
}

export default login;
