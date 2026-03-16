import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

// Environment variable names supported:
// DB_HOST, DB_NAME, DB_USER, DB_PASSWORD, DB_PORT
// DB_TEST_NAME (optional) for the test database
const DB_HOST = process.env.DB_HOST || process.env.POSTGRES_HOST || "127.0.0.1";
const DB_PORT = Number(process.env.DB_PORT || process.env.POSTGRES_PORT || 5432);

// Choose database depending on NODE_ENV
const isTest = process.env.NODE_ENV === "test" || process.env.DB_ENV === "test";
const DB_NAME = isTest
  ? process.env.DB_TEST_NAME || process.env.POSTGRES_TEST_DB || process.env.DB_NAME
  : process.env.DB_NAME || process.env.POSTGRES_DB || "store";

const DB_USER = process.env.DB_USER || process.env.POSTGRES_USER || "postgres";
const DB_PASSWORD = process.env.DB_PASSWORD || process.env.POSTGRES_PASSWORD || "";

const client = new Pool({
  host: DB_HOST,
  database: DB_NAME,
  user: DB_USER,
  password: DB_PASSWORD,
  port: DB_PORT,
});

export default client;
