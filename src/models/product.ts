import client from "../database";

export type Product = {
  id?: number;
  name: string;
  price: number;
};

export class ProductModel {
  async index(): Promise<Product[]> {
    const conn = await client.connect();
    const sql = "SELECT * FROM products";
    const result = await conn.query(sql);
    conn.release();
    return result.rows;
  }

  async show(id: number): Promise<Product> {
    const conn = await client.connect();
    const sql = "SELECT * FROM products WHERE id=$1";
    const result = await conn.query(sql, [id]);
    conn.release();
    return result.rows[0];
  }

  async create(p: Product): Promise<Product> {
    const conn = await client.connect();
    const sql =
      "INSERT INTO products (name, price) VALUES ($1, $2) RETURNING *";
    const result = await conn.query(sql, [p.name, p.price]);
    conn.release();
    return result.rows[0];
  }

async update(id: number, name: string, price: number): Promise<Product> {
  const conn = await client.connect();
  const sql =
    "UPDATE products SET name=$1, price=$2 WHERE id=$3 RETURNING *";
  const result = await conn.query(sql, [name, price, id]);
  conn.release();
  return result.rows[0];
}

async delete(id: number): Promise<Product> {
  const conn = await client.connect();
  const sql = "DELETE FROM products WHERE id=$1 RETURNING *";
  const result = await conn.query(sql, [id]);
  conn.release();
  return result.rows[0];
}}
