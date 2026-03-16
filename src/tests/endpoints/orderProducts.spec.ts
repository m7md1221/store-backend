import supertest from 'supertest';
import app from '../../server';

describe('OrderProducts Endpoints', () => {
  const request = supertest(app);
  let token: string;
  let orderId: number;
  let productId: number;
  let userId: number;

  beforeAll(async () => {
    const client = require('../../database').default;
    await client.query('DELETE FROM order_products');
    await client.query('DELETE FROM orders');
    await client.query('DELETE FROM products');
    await client.query('DELETE FROM users');

    // signup user to get token
    const username = `op_endpoint_${Date.now()}`;
    const signup = await request.post('/users').send({
      username,
      firstname: 'OP',
      lastname: 'Test',
      email: `${username}@test.com`,
      password: 'password123',
    });
    token = signup.body.token;
    userId = signup.body.user.id;

    // create product
    const prod = await request
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'OP Product', price: 9.99 });
    productId = prod.body.id;

    // create order
    const ord = await request
      .post('/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({ user_id: userId, status: 'active' });
    orderId = ord.body.id;
  });

  it('should add product to order', async () => {
    const res = await request
      .post(`/orders/${orderId}/products`)
      .set('Authorization', `Bearer ${token}`)
      .send({ product_id: productId, quantity: 2 });
    expect(res.status).toBe(200);
    expect(res.body.quantity).toBe(2);
  });

  it('should retrieve order products via order GET', async () => {
    const res = await request
      .get(`/orders/${orderId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.products)).toBeTrue();
    expect(res.body.products.length).toBeGreaterThan(0);
  });
});
