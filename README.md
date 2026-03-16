# 📦 Storefront Backend Project

Node.js · Express · PostgreSQL · JWT · TypeScript

This project implements a full RESTful API for a simple e-commerce backend.
It includes authentication, database migrations, and CRUD operations for Users, Products, and Orders.

## 🚀 Getting Started

Follow the steps below to set up and run the project locally.

# 📌 1. Project Setup
Clone the project
git clone <your-repo-url>
cd store-backend

Install dependencies
npm install

# 📌 2. Environment Variables (Important)

Create a file named .env in the project root:

POSTGRES_HOST=127.0.0.1
POSTGRES_DB=store
POSTGRES_TEST_DB=store_test
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
POSTGRES_PORT=5432

BCRYPT_PASSWORD=secret_pepper
SALT_ROUNDS=10
TOKEN_SECRET=my_jwt_secret


⚠️ Make sure .env is included in .gitignore
(Required by Rubric)

# 📌 3. Database Setup (PostgreSQL)
Create the database

Open pgAdmin or SQL shell and run:

CREATE DATABASE store;
CREATE DATABASE store_test;

# 📌 4. Run Database Migrations

Use db-migrate to create all tables:

npx db-migrate up


This will create:

Table	Description
users	Stores user info with encrypted passwords
products	Product catalog
orders	User orders
order_products	Join table for order → products
# 📌 5. Start the Server

Run the development server:

npm run dev


The API will be available at:

http://localhost:3000

# 📌 6. API Overview (RESTful)
Users
Method	Endpoint	Description
POST	/users	Create user (Signup)
POST	/users/login	Login (returns JWT)
GET	/users	Get all users (Protected)
GET	/users/:id	Get user by ID (Protected)
PUT	/users/:id	Update user (Protected)
DELETE	/users/:id	Delete user (Protected)
Products
Method	Endpoint	Description
GET	/products	Get all products
GET	/products/:id	Get product by ID
POST	/products	Create product (Protected)
PUT	/products/:id	Update product (Protected)
DELETE	/products/:id	Delete product (Protected)
Orders
Method	Endpoint	Description
GET	/orders	Get all orders (Protected)
GET	/orders/:id	Get order + products (Protected)
POST	/orders	Create order (Protected)
PUT	/orders/:id	Update order status (Protected)
DELETE	/orders/:id	Delete order (Protected)
POST	/orders/:id/products	Add product to order (Protected)
# 📌 7. Testing (Jasmine + Supertest)

Commands:

Run tests
npm run test

Test includes:

Model unit tests

Endpoint integration tests

JWT authentication tests

Database reset for test DB

# 📌 8. Scripts

From package.json:

"scripts": {
  "dev": "ts-node-dev --respawn --transpile-only src/server.ts",
  "test": "jasmine",
  "migrate": "db-migrate up"
}

# 📌 9. Technologies Used

Node.js

Express

TypeScript

PostgreSQL

db-migrate

Jasmine

Supertest

bcrypt

JWT Authentication