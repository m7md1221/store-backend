import { ProductModel } from "../../src/models/product";
import { resetDB } from "../helpers/resetDB";

const productModel = new ProductModel();

describe("Product Model", () => {
  beforeAll(async () => {
    await resetDB();
  });

  it("should create a product", async () => {
    const result = await productModel.create({
      name: "Test Product",
      price: 50
    });

    expect(result.name).toBe("Test Product");
  });

  it("should return a list of products", async () => {
    const result = await productModel.index();
    expect(result.length).toBeGreaterThan(0);
  });

  it("should return a single product", async () => {
    const result = await productModel.show(1);
    expect(result.id).toBe(1);
  });
});
