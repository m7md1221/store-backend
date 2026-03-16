import { OrderModel } from "../../src/models/order";
import { resetDB } from "../helpers/resetDB";
import { UserModel } from "../../src/models/user";

const orderModel = new OrderModel();
const userModel = new UserModel();

describe("Orders Model", () => {
  beforeAll(async () => {
    await resetDB();
    await userModel.create({
      username: "testuser",
      firstname: "Test",
      lastname: "User",
      email: "test@test.com",
      password: "1234"
    });
  });

  it("should create an order", async () => {
    const result = await orderModel.create({
      user_id: 1,
      status: "active"
    });

    expect(result.status).toBe("active");
  });

  it("should return order list", async () => {
    const result = await orderModel.index();
    expect(result.length).toBeGreaterThan(0);
  });

  it("should return a single order", async () => {
    const result = await orderModel.show(1);
    expect(result.id).toBe(1);
  });
});
