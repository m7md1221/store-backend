import { request } from "../helpers/reporter";
import { resetDB } from "../helpers/resetDB";

let token = "";

describe("Users API", () => {
  beforeAll(async () => {
    await resetDB();

    const res = await request.post("/users").send({
      username: "mohammad",
      firstname: "Mohammad",
      lastname: "Dawabsheh",
      email: "test@test.com",
      password: "1234"
    });

    token = res.body.token;
  });

  it("should login user", async () => {
    const res = await request.post("/users/login").send({
      username: "mohammad",
      password: "1234"
    });

    expect(res.status).toBe(200);
  });

  it("should get users list", async () => {
    const res = await request
      .get("/users")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
  });
});
