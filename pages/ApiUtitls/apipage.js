const users = {
  email: "admin@test.com",
  password: "admin123",
};

class apipage {
  constructor(request) {
    this.request = request;
  }

  async loginapi() {
    const response = await this.request.post("http://localhost:8080/login", {
      data: users,
    });

    const body = await response.json();

    console.log("Status:", response.status());
    console.log(body);

    return response;
  }

  async employeedetail() {
    const employee = await this.request.get("http://localhost:8080/employees");
    const body = await employee.json();
    console.log(body);
  }
}

export default apipage;
