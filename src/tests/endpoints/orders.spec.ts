import supertest from 'supertest';
import app from '../../server';

describe('Orders Endpoints', () => {
  const request = supertest(app);
  let token: string;
  let orderId: number;
  let userId: number;

  beforeAll(async () => {
    const client = require('../../database').default;
    await client.query('DELETE FROM order_products');
    await client.query('DELETE FROM orders');
    await client.query('DELETE FROM products');
    await client.query('DELETE FROM users');

    // Create user via HTTP signup to obtain token
    const username = `orderuser_${Date.now()}`;
    const signup = await request.post('/users').send({
      username,
      firstname: 'Order',
      lastname: 'Test',
      email: `${username}@test.com`,
      password: 'password123',
    });
    token = signup.body.token;
    userId = signup.body.user.id;
  });

  it('should get all orders with token', async () => {
    const res = await request
      .get('/orders')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('should create order with token', async () => {
    const res = await request
      .post('/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({
        user_id: userId,
        status: 'active',
      });
    expect(res.status).toBe(200);
    if (res.body && res.body.id) {
      orderId = res.body.id;
    }
  });

  it('should get order by id with token', async () => {
    if (orderId) {
      const res = await request
        .get(`/orders/${orderId}`)
        .set('Authorization', `Bearer ${token}`);
      expect(res.status).toBe(200);
    }
  });

  it('should update order', async () => {
    if (orderId) {
      const res = await request
        .put(`/orders/${orderId}`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          status: 'complete',
        });
      expect(res.status).toBe(200);
    }
  });

  it('should delete order', async () => {
    if (orderId) {
      const res = await request
        .delete(`/orders/${orderId}`)
        .set('Authorization', `Bearer ${token}`);
      expect(res.status).toBe(200);
    }
  });
});
