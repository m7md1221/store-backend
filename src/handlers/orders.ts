import { Router, Request, Response } from "express";
import { OrderModel } from "../models/order";
import { OrderProductsModel } from "../models/orderProducts";
import { verifyAuthToken } from "../middleware/auth";

const router = Router();
const orderModel = new OrderModel();
const orderProductsModel = new OrderProductsModel();

// An order is visible only to the user who placed it.
const ownsOrder = async (req: Request, res: Response): Promise<boolean> => {
  const order = await orderModel.show(Number(req.params.id));
  return order?.user_id === res.locals.userId;
};

// GET all orders of the signed-in user
router.get("/", verifyAuthToken, async (req: Request, res: Response) => {
  try {
    const orders = await orderModel.indexByUser(res.locals.userId);
    res.json(orders);
  } catch (err) {
    console.error('GET /orders error:', err);
    res.status(500).json({ error: 'Failed to retrieve orders' });
  }
});

// GET order + products
router.get("/:id", verifyAuthToken, async (req: Request, res: Response) => {
  try {
    if (!(await ownsOrder(req, res))) {
      return res.status(404).json({ error: "Order not found" });
    }
    const order = await orderModel.show(Number(req.params.id));
    const products = await orderProductsModel.getOrderProducts(
      Number(req.params.id)
    );
    res.json({ order, products });
  } catch (err) {
    console.error('GET /orders/:id error:', err);
    res.status(500).json({ error: 'Failed to retrieve order' });
  }
});

// CREATE new order
router.post("/", verifyAuthToken, async (req: Request, res: Response) => {
  try {
    const newOrder = await orderModel.create({
      user_id: res.locals.userId,
      status: req.body.status,
    });
    res.json(newOrder);
  } catch (err) {
    console.error('POST /orders error:', err);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// UPDATE order status
router.put("/:id", verifyAuthToken, async (req: Request, res: Response) => {
  try {
    if (!(await ownsOrder(req, res))) {
      return res.status(404).json({ error: "Order not found" });
    }
    const updatedOrder = await orderModel.update(
      Number(req.params.id),
      req.body.status
    );
    res.json(updatedOrder);
  } catch (err) {
    console.error('PUT /orders/:id error:', err);
    res.status(500).json({ error: 'Failed to update order' });
  }
});

// DELETE order
router.delete("/:id", verifyAuthToken, async (req: Request, res: Response) => {
  try {
    if (!(await ownsOrder(req, res))) {
      return res.status(404).json({ error: "Order not found" });
    }
    const deleted = await orderModel.delete(Number(req.params.id));
    res.json(deleted);
  } catch (err) {
    console.error('DELETE /orders/:id error:', err);
    res.status(500).json({ error: 'Failed to delete order' });
  }
});

// ADD product to order
router.post(
  "/:id/products",
  verifyAuthToken,
  async (req: Request, res: Response) => {
    try {
      if (!(await ownsOrder(req, res))) {
        return res.status(404).json({ error: "Order not found" });
      }
      const added = await orderProductsModel.addProduct({
        order_id: Number(req.params.id),
        product_id: req.body.product_id,
        quantity: req.body.quantity,
      });

      res.json(added);
    } catch (err) {
      console.error('POST /orders/:id/products error:', err);
      res.status(500).json({ error: 'Failed to add product to order' });
    }
  }
);

export default router;
