📌 REQUIREMENTS.md
API Requirements

This document describes the RESTful API endpoints, HTTP verbs, and the database schema used in this project.
All endpoints follow REST conventions and return data as JSON.

## 1. Users Endpoints
Endpoint	Method	Description
/users	GET	Get all users (Protected – requires token)
/users/:id	GET	Get a single user by ID (Protected)
/users	POST	Create new user (Signup)
/users/login	POST	Authenticate user and return JWT
/users/:id	PUT	Update user info (Protected)
/users/:id	DELETE	Delete user (Protected)
## 2. Products Endpoints
Endpoint	Method	Description
/products	GET	Get all products
/products/:id	GET	Get a product by ID
/products	POST	Create product (Protected)
/products/:id	PUT	Update product (Protected)
/products/:id	DELETE	Delete product (Protected)
## 3. Orders Endpoints
Endpoint	Method	Description
/orders	GET	Get all orders (Protected)
/orders/:id	GET	Get order + products inside it (Protected)
/orders	POST	Create new order (Protected)
/orders/:id	PUT	Update order status (Protected)
/orders/:id	DELETE	Delete order (Protected)
/orders/:id/products	POST	Add product to order (Protected)
# 4. Authentication Requirements

Users must receive a JWT token when logging in or creating an account.

Any route marked as Protected must include the following header:

Authorization: Bearer <token>


Protected endpoints return 401 Unauthorized if no valid token is provided.

# 5. Database Schema

The application uses PostgreSQL with the following tables:

### Users Table
Column	Type	Description
id	SERIAL PRIMARY KEY	User ID
username	VARCHAR(100) UNIQUE	Login username
firstname	VARCHAR(100)	First name
lastname	VARCHAR(100)	Last name
email	VARCHAR(255) UNIQUE	User email
password	VARCHAR	Hashed password
### Products Table
Column	Type	Description
id	SERIAL PRIMARY KEY	Product ID
name	VARCHAR(150)	Product name
price	NUMERIC(10,2)	Product price
### Orders Table
Column	Type	Description
id	SERIAL PRIMARY KEY	Order ID
user_id	INTEGER (FK → users.id)	Owner of the order
status	VARCHAR(20)	e.g., active / complete
### Order_Products Table (Many-to-many)
Column	Type	Description
id	SERIAL PRIMARY KEY	Record ID
order_id	INTEGER (FK → orders.id)	Target order
product_id	INTEGER (FK → products.id)	Product inside order
quantity	INTEGER	Number of items
## 6. Data Relationships

One user → can have many orders

One order → can contain many products

One product → can be part of many orders

Relationship implemented using order_products join table

## 7. Expected Data Shapes
User
{
  id?: number;
  username: string;
  firstname: string;
  lastname: string;
  email: string;
  password: string;
}

Product
{
  id?: number;
  name: string;
  price: number;
}

Order
{
  id?: number;
  user_id: number;
  status: string;
}

OrderProduct
{
  id?: number;
  order_id: number;
  product_id: number;
  quantity: number;
}
