import { OrderModel } from '../../models/order';
import { UserModel } from '../../models/user';

describe('Order Model', () => {
  const orderModel = new OrderModel();
  const userModel = new UserModel();
  let orderId: number;
  let userId: number;

  beforeAll(async () => {
    // Create test user first
    const username = `orderuser_${Date.now()}`;
    const user = await userModel.create({
      username,
      firstname: 'Order',
      lastname: 'Test',
      email: `${username}@test.com`,
      password: 'password123',
    });
    userId = user.id as number;
  });


  it('should create an order', async () => {
    const order = await orderModel.create({
      user_id: userId,
      status: 'active',
    });
    orderId = order.id as number;
    expect(order.status).toBe('active');
  });

  it('should retrieve all orders', async () => {
    const orders = await orderModel.index();
    expect(Array.isArray(orders)).toBeTrue();
  });

  it('should retrieve an order by id', async () => {
    if (orderId) {
      const order = await orderModel.show(orderId);
      expect(order).toBeDefined();
      expect(order.user_id).toBe(userId);
    }
  });

  it('should update an order status', async () => {
    if (orderId) {
      const updated = await orderModel.update(orderId, 'complete');
      expect(updated).toBeDefined();
      expect(updated.status).toBe('complete');
    }
  });

  it('should delete an order', async () => {
    if (orderId) {
      const deleted = await orderModel.delete(orderId);
      expect(deleted).toBeDefined();
      expect(deleted.id).toBe(orderId);
    }
  });
});
