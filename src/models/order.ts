import client from "../database";

export type Order = {
  id?: number;
  user_id: number;
  status: string;
};

export class OrderModel {
  async index(): Promise<Order[]> {
    const conn = await client.connect();
    const sql = "SELECT * FROM orders";
    const result = await conn.query(sql);
    conn.release();
    return result.rows;
  }

  async indexByUser(userId: number): Promise<Order[]> {
    const conn = await client.connect();
    const sql = "SELECT * FROM orders WHERE user_id=$1";
    const result = await conn.query(sql, [userId]);
    conn.release();
    return result.rows;
  }

  async show(id: number): Promise<Order> {
    const conn = await client.connect();
    const sql = "SELECT * FROM orders WHERE id=$1";
    const result = await conn.query(sql, [id]);
    conn.release();
    return result.rows[0];
  }

  async create(o: Order): Promise<Order> {
    const conn = await client.connect();
    const sql =
      "INSERT INTO orders (user_id, status) VALUES ($1, $2) RETURNING *";
    const result = await conn.query(sql, [o.user_id, o.status]);
    conn.release();
    return result.rows[0];
  }

  async update(id: number, status: string): Promise<Order> {
    const conn = await client.connect();
    const sql = `
      UPDATE orders
      SET status=$1
      WHERE id=$2
      RETURNING *;
    `;
    const result = await conn.query(sql, [status, id]);
    conn.release();
    return result.rows[0];
  }

  async delete(id: number): Promise<Order> {
    const conn = await client.connect();
    const sql = `
      DELETE FROM orders
      WHERE id=$1
      RETURNING *;
    `;
    const result = await conn.query(sql, [id]);
    conn.release();
    return result.rows[0];
  }
}
