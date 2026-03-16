import supertest from 'supertest';
import app from '../../server';
import client from '../../database';

describe('Users Endpoints', () => {
  const request = supertest(app);
  let token: string;
  let userId: number;
  let username: string;

  beforeAll(async () => {
    // Clean DB before endpoint tests
    await client.query('DELETE FROM order_products');
    await client.query('DELETE FROM orders');
    await client.query('DELETE FROM products');
    await client.query('DELETE FROM users');

    // Create a user via signup so we have a token for protected routes
    username = `endpointuser_${Date.now()}`;
    const res = await request.post('/users').send({
      username,
      firstname: 'EP',
      lastname: 'User',
      email: `${username}@test.com`,
      password: 'password123',
    });
    token = res.body.token;
    userId = res.body.user.id;
  });
  it('should signup a new user', async () => {
    const u = `newuser_${Date.now()}`;
    const res = await request.post('/users').send({
      username: u,
      firstname: 'John',
      lastname: 'Doe',
      email: `${u}@test.com`,
      password: 'password123',
    });
    expect(res.status).toBe(200);
    expect(res.body.user.username).toBe(u);
    expect(res.body.token).toBeDefined();
  });

  it('should login user', async () => {
    // login using the user created in beforeAll (endpointuser)
    const res = await request.post('/users/login').send({
      username,
      password: 'password123',
    });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it('should get all users with token', async () => {
    const res = await request
      .get('/users')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('should get user by id with token', async () => {
    const res = await request
      .get(`/users/${userId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.username).toBe(username);
  });

  it('should update user', async () => {
    const res = await request
      .put(`/users/${userId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        username: username,
        firstname: 'Jane',
        lastname: 'Doe',
        email: `${username}@test.com`,
      });
    expect(res.status).toBe(200);
    expect(res.body.firstname).toBe('Jane');
  });

  it('should delete user', async () => {
    const res = await request
      .delete(`/users/${userId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
  });
});
