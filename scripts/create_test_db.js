const { Client } = require('pg');

const host = process.env.DB_HOST || process.env.POSTGRES_HOST || '127.0.0.1';
const port = Number(process.env.DB_PORT || process.env.POSTGRES_PORT || 5432);
const user = process.env.DB_USER || process.env.POSTGRES_USER || 'postgres';
const password = process.env.DB_PASSWORD || process.env.POSTGRES_PASSWORD || '';
const dbName = process.env.DB_TEST_NAME || process.env.POSTGRES_TEST_DB || 'store_test';

async function createDb() {
  const client = new Client({ host, port, user, password, database: 'postgres' });
  try {
    await client.connect();
    console.log('Connected to postgres, creating database', dbName);
    await client.query(`CREATE DATABASE "${dbName}"`);
    console.log('Database created:', dbName);
  } catch (err) {
    if (err && err.code === '42P04') {
      console.log('Database already exists:', dbName);
    } else {
      console.error('Failed to create database:', err.message || err);
      process.exit(1);
    }
  } finally {
    await client.end();
  }
}

createDb();
