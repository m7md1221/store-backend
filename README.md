# Storefront Backend

A REST API for a small online shop: users, products and orders. Written in TypeScript with Express and PostgreSQL.

This is coursework, built to a given set of requirements ([REQUIREMENTS.md](REQUIREMENTS.md)).

![Product list returned by the API, running locally with invented products](docs/products.png)

## Features

- Sign-up and sign-in with JSON Web Tokens
- Passwords hashed with bcrypt
- Products that anyone can read and signed-in users can manage
- Orders that only their owner can see or change
- Database migrations
- Jasmine tests for the models and the endpoints

## Stack

Node.js, Express 5, TypeScript, PostgreSQL, db-migrate, Jasmine, Supertest

## Run it

You need Node.js 20 or newer and PostgreSQL.

1. Install the packages: `npm install`
2. Create two empty databases, for example `store` and `store_test`.
3. Copy `.env.example` to `.env` and fill it in. `SALT_ROUNDS` is a number such as `10`.
4. Create the tables: `npm run migrate`
5. Start the server: `npm run dev`

The API runs on http://localhost:3000.

For a compiled version, use `npm run build` and then `npm start`.

## Tests

```bash
npm run migrate:test
npm test
```

The tests delete all rows in the database named by `POSTGRES_TEST_DB`, so keep it separate.

## Endpoints

"Token" means the request needs the header `Authorization: Bearer <token>`.

| Method | Path | Access |
| --- | --- | --- |
| POST | `/users` | Public, returns a token |
| POST | `/users/login` | Public, returns a token |
| GET | `/users`, `/users/:id` | Token |
| PUT, DELETE | `/users/:id` | Token, own account only |
| GET | `/products`, `/products/:id` | Public |
| POST | `/products` | Token |
| PUT, DELETE | `/products/:id` | Token |
| GET | `/orders` | Token, returns your own orders |
| POST | `/orders` | Token, creates an order for you |
| GET, PUT, DELETE | `/orders/:id` | Token, own orders only |
| POST | `/orders/:id/products` | Token, own orders only |

## Structure

```text
migrations/     Database tables
src/server.ts   Starts the app
src/handlers/   Routes
src/middleware/ Token check
src/models/     SQL queries
src/tests/      Tests
```

## Not finished yet

- There is no admin role, so every signed-in user can manage products and list users.
- Tokens do not expire.
- Request bodies are not validated, so a missing field answers 500.
- `spec/` holds an older copy of the tests that `npm test` does not run.
