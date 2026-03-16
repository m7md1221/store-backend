import express, { Application, Request, Response } from "express";
import cors from "cors";
import userRoutes from "./handlers/users";
import dotenv from "dotenv";

dotenv.config();

const app: Application = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req: Request, res: Response) => {
  res.json({ message: "API is working 🚀" });
});

// register routes BEFORE listen()
app.use("/users", userRoutes);
import productRoutes from "./handlers/products";
app.use("/products", productRoutes);
import orderRoutes from "./handlers/orders";
app.use("/orders", orderRoutes);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  console.log("🔍 POSTGRES_PASSWORD from env =", process.env.POSTGRES_PASSWORD);
});

export default app;
