import { ProductModel } from '../../models/product';

describe('Product Model', () => {
  const productModel = new ProductModel();
  let productId: number;

  beforeAll(async () => {
    const client = require('../../database').default;
    await client.query('DELETE FROM order_products');
    await client.query('DELETE FROM orders');
    await client.query('DELETE FROM products');
    await client.query('DELETE FROM users');
  });

  it('should create a product', async () => {
    const product = await productModel.create({
      name: 'Test Product',
      price: 29.99,
    });
    productId = product.id as number;
    expect(product.name).toBe('Test Product');
  });

  it('should retrieve all products', async () => {
    const products = await productModel.index();
    expect(products.length).toBeGreaterThan(0);
  });

  it('should retrieve a product by id', async () => {
      if (productId) {
        const product = await productModel.show(productId);
        expect(product).toBeDefined();
      }
  });

  it('should update a product', async () => {
      if (productId) {
        const updated = await productModel.update(productId, 'Updated Product', 39.99);
        expect(updated).toBeDefined();
      }
  });

  it('should delete a product', async () => {
      if (productId) {
        const deleted = await productModel.delete(productId);
        expect(deleted).toBeDefined();
      }
  });
});
