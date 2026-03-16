import supertest from 'supertest';
import app from '../../server';

describe('Products Endpoints', () => {
  const request = supertest(app);
  let token: string;
  let productId: number;

  beforeAll(async () => {
    const client = require('../../database').default;
    await client.query('DELETE FROM order_products');
    await client.query('DELETE FROM orders');
    await client.query('DELETE FROM products');
    await client.query('DELETE FROM users');

    // Create a user and get token via signup
    const username = `produser_${Date.now()}`;
    const signup = await request.post('/users').send({
      username,
      firstname: 'Product',
      lastname: 'Test',
      email: `${username}@test.com`,
      password: 'password123',
    });
    token = signup.body.token;
  });

  it('should get all products', async () => {
    const res = await request.get('/products');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('should get product by id', async () => {
    const res = await request.get('/products/1');
    expect(res.status).toBe(200);
  });

  it('should create product with token', async () => {
    const res = await request
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Test Product',
        price: 29.99,
      });
    expect(res.status).toBe(200);
    if (res.body && res.body.id) {
      productId = res.body.id;
    }
  });

  it('should update product', async () => {
    if (productId) {
      const res = await request
        .put(`/products/${productId}`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          name: 'Updated Product',
          price: 39.99,
        });
      expect(res.status).toBe(200);
    }
  });

  it('should delete product', async () => {
    if (productId) {
      const res = await request
        .delete(`/products/${productId}`)
        .set('Authorization', `Bearer ${token}`);
      expect(res.status).toBe(200);
    }
  });
});
