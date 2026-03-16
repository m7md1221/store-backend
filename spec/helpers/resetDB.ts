import client from "../../src/database";

export const resetDB = async () => {
  const conn = await client.connect();
  await conn.query("DELETE FROM order_products;");
  await conn.query("DELETE FROM orders;");
  await conn.query("DELETE FROM products;");
  await conn.query("DELETE FROM users;");
  conn.release();
};
