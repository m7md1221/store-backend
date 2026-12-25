import supertest from 'supertest';
import app from '../../server';
import client from '../../database';

describe('Permissions', () => {
  const request = supertest(app);
  let owner: { id: number; token: string };
  let other: { id: number; token: string };
  let orderId: number;

  const signup = async (name: string) => {
    const username = `${name}_${Date.now()}`;
    const res = await request.post('/users').send({
      username,
      firstname: name,
      lastname: 'Test',
      email: `${username}@test.com`,
      password: 'password123',
    });
    return { id: res.body.user.id, token: res.body.token };
  };

  beforeAll(async () => {
    await client.query('DELETE FROM users');
    owner = await signup('owner');
    other = await signup('other');
    const order = await request
      .post('/orders')
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ status: 'active' });
    orderId = order.body.id;
  });

  it('should not let a user change or delete another user', async () => {
    const auth = `Bearer ${other.token}`;
    const put = await request.put(`/users/${owner.id}`).set('Authorization', auth).send({});
    const del = await request.delete(`/users/${owner.id}`).set('Authorization', auth);
    expect(put.status).toBe(403);
    expect(del.status).toBe(403);
  });

  it('should hide an order from everyone but its owner', async () => {
    const auth = `Bearer ${other.token}`;
    const get = await request.get(`/orders/${orderId}`).set('Authorization', auth);
    const del = await request.delete(`/orders/${orderId}`).set('Authorization', auth);
    const list = await request.get('/orders').set('Authorization', auth);
    expect(get.status).toBe(404);
    expect(del.status).toBe(404);
    expect(list.body).toEqual([]);
  });

  it('should place an order for the signed-in user, not the one in the body', async () => {
    const res = await request
      .post('/orders')
      .set('Authorization', `Bearer ${other.token}`)
      .send({ user_id: owner.id, status: 'active' });
    expect(res.body.user_id).toBe(other.id);
  });
});
