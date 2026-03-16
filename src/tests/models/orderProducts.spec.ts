import { OrderProductsModel } from '../../models/orderProducts';
import { OrderModel } from '../../models/order';
import { ProductModel } from '../../models/product';
import { UserModel } from '../../models/user';

describe('OrderProducts Model', () => {
  const opModel = new OrderProductsModel();
  const orderModel = new OrderModel();
  const productModel = new ProductModel();
  const userModel = new UserModel();
  let orderId: number;
  let productId: number;

  beforeAll(async () => {
    const client = require('../../database').default;
    await client.query('DELETE FROM order_products');
    await client.query('DELETE FROM orders');
    await client.query('DELETE FROM products');
    await client.query('DELETE FROM users');

    // Create user
    const username = `opuser_${Date.now()}`;
    const user = await userModel.create({
      username,
      firstname: 'OP',
      lastname: 'Test',
      email: `${username}@test.com`,
      password: 'password123',
    });

    // Create product
    const product = await productModel.create({
      name: 'OP Product',
      price: 19.99,
    });
    productId = product.id as number;

    // Create order
    const order = await orderModel.create({
      user_id: user.id as number,
      status: 'active',
    });
    orderId = order.id as number;
  });

  it('should add product to order', async () => {
    const op = await opModel.addProduct({
      order_id: orderId,
      product_id: productId,
      quantity: 2,
    });
    expect(op.quantity).toBe(2);
  });

  it('should retrieve order products', async () => {
    const ops = await opModel.getOrderProducts(orderId);
    expect(ops.length).toBeGreaterThan(0);
  });
});
