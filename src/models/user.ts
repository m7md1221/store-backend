import client from "../database";
import bcrypt from "bcrypt";

const pepper = process.env.BCRYPT_PASSWORD;
const salt = Number(process.env.SALT_ROUNDS);

export type User = {
  id?: number;
  username: string;
  firstname: string;
  lastname: string;
  email: string;
  password: string;
};

export class UserModel {
  async index(): Promise<User[]> {
    const conn = await client.connect();
    const sql = "SELECT id, username, firstname, lastname, email FROM users";
    const result = await conn.query(sql);
    conn.release();
    return result.rows;
  }
async authenticate(username: string, password: string): Promise<User | null> {
  const conn = await client.connect();
  const sql = "SELECT * FROM users WHERE username=$1";

  const result = await conn.query(sql, [username]);
  conn.release();

  if (result.rows.length) {
    const user = result.rows[0];

    const validPassword = bcrypt.compareSync(password + pepper, user.password);

    if (validPassword) {
      return user;
    }
  }

  return null;
}

  async create(u: User): Promise<User> {
    const conn = await client.connect();
    const sql =
      "INSERT INTO users (username, firstname, lastname, email, password) VALUES ($1, $2, $3, $4, $5) RETURNING id, username, firstname, lastname, email";

    const hashedPassword = bcrypt.hashSync(
      u.password + pepper,
      salt
    );

    const result = await conn.query(sql, [
      u.username,
      u.firstname,
      u.lastname,
      u.email,
      hashedPassword,
    ]);
    conn.release();
    return result.rows[0];
  }

  async show(id: number): Promise<User> {
    const conn = await client.connect();
    const sql =
      "SELECT id, username, firstname, lastname, email FROM users WHERE id=$1";
    const result = await conn.query(sql, [id]);
    conn.release();
    return result.rows[0];
  }
  async update(id: number, u: User): Promise<User> {
  const conn = await client.connect();
  const sql = `
    UPDATE users
    SET username=$1, firstname=$2, lastname=$3, email=$4
    WHERE id=$5
    RETURNING id, username, firstname, lastname, email;
  `;
  const result = await conn.query(sql, [
    u.username,
    u.firstname,
    u.lastname,
    u.email,
    id,
  ]);
  conn.release();
  return result.rows[0];
}

async delete(id: number): Promise<User> {
  const conn = await client.connect();
  const sql = `DELETE FROM users WHERE id=$1 RETURNING id, username`;
  const result = await conn.query(sql, [id]);
  conn.release();
  return result.rows[0];
}

}
