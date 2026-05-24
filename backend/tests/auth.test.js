const request = require("supertest");

// IMPORT YOUR EXPRESS APP
const app = require("../server");

describe("Auth API", () => {

  // =====================================
  // SAMPLE TEST
  // =====================================
  test("sample test should pass", () => {

    expect(1 + 1).toBe(2);

  });

  // =====================================
  // REGISTER USER TEST
  // =====================================
  test("should register a new user", async () => {

    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: "testuser@gmail.com",
        password: "123456"
      });

    // STATUS CODE CHECK
    expect(res.statusCode).toBe(201);

    // RESPONSE BODY CHECK
    expect(res.body).toHaveProperty("success");

  });

  // =====================================
  // LOGIN USER TEST
  // =====================================
  test("should login existing user", async () => {

    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "testuser@gmail.com",
        password: "123456"
      });

    // STATUS CODE CHECK
    expect(res.statusCode).toBe(200);

    // TOKEN CHECK
    expect(res.body).toHaveProperty("token");

  });

  // =====================================
  // INVALID LOGIN TEST
  // =====================================
  test("should fail with wrong password", async () => {

    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "testuser@gmail.com",
        password: "wrongpassword"
      });

    expect(res.statusCode).toBe(401);

  });

});