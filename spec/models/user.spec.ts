import { UserModel } from "../../src/models/user";
import { resetDB } from "../helpers/resetDB";

const userModel = new UserModel();

describe("User Model", () => {
  beforeAll(async () => {
    await resetDB();
  });

  it("should create a user", async () => {
    const result = await userModel.create({
      username: "mohammad",
      firstname: "Mohammad",
      lastname: "Dawabsheh",
      email: "test@test.com",
      password: "1234"
    });

    expect(result.username).toBe("mohammad");
  });

  it("should return list of users", async () => {
    const result = await userModel.index();
    expect(result.length).toBeGreaterThan(0);
  });

  it("should return a single user", async () => {
    const result = await userModel.show(1);
    expect(result.id).toBe(1);
  });
});
