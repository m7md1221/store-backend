import { UserModel } from '../../models/user';
import client from '../../database';

describe('User Model', () => {
  const userModel = new UserModel();
  let userId: number;
  let username: string;

  beforeAll(async () => {
    // Clean dependent tables in order to avoid FK/unique constraint issues
    await client.query('DELETE FROM order_products');
    await client.query('DELETE FROM orders');
    await client.query('DELETE FROM products');
    await client.query('DELETE FROM users');

    // Create a user once for all tests in this suite so tests are independent of order
    username = `testuser_${Date.now()}`;
    const user = await userModel.create({
      username,
      firstname: 'Test',
      lastname: 'User',
      email: `${username}@test.com`,
      password: 'password123',
    });
    userId = user.id as number;
  });

  it('should retrieve all users', async () => {
    const users = await userModel.index();
    expect(users.length).toBeGreaterThan(0);
  });

  it('should retrieve a user by id', async () => {
    const user = await userModel.show(userId);
    expect(user.username).toBe(username);
  });

  it('should authenticate user with correct password', async () => {
    const user = await userModel.authenticate(username, 'password123');
    expect(user).toBeTruthy();
  });

  it('should fail authentication with wrong password', async () => {
    const user = await userModel.authenticate(username, 'wrongpassword');
    expect(user).toBeNull();
  });

  it('should update a user', async () => {
    const updated = await userModel.update(userId, {
      username: 'testuser',
      firstname: 'Updated',
      lastname: 'User',
      email: 'updated@test.com',
      password: 'password123',
    });
    expect(updated.firstname).toBe('Updated');
  });

  it('should delete a user', async () => {
    const deleted = await userModel.delete(userId);
    expect(deleted.id).toBe(userId);
  });
});
