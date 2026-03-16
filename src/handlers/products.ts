import { Router, Request, Response } from "express";
import { ProductModel } from "../models/product";
import { verifyAuthToken } from "../middleware/auth";

const router = Router();
const productModel = new ProductModel();

// GET all products
router.get("/", async (req: Request, res: Response) => {
  try {
    const products = await productModel.index();
    res.json(products);
  } catch (err) {
    console.error('GET /products error:', err);
    res.status(500).json({ error: 'Failed to retrieve products' });
  }
});

// GET product by ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const product = await productModel.show(Number(req.params.id));
    res.json(product);
  } catch (err) {
    console.error('GET /products/:id error:', err);
    res.status(500).json({ error: 'Failed to retrieve product' });
  }
});

// CREATE product (protected)
router.post("/", verifyAuthToken, async (req: Request, res: Response) => {
  try {
    const product = await productModel.create(req.body);
    res.json(product);
  } catch (err) {
    console.error('POST /products error:', err);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// UPDATE product (protected)
router.put("/:id", verifyAuthToken, async (req: Request, res: Response) => {
  try {
    const updated = await productModel.update(
      Number(req.params.id),
      req.body.name,
      req.body.price
    );

    res.json(updated);
  } catch (err) {
    console.error('PUT /products/:id error:', err);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// DELETE product (protected)
router.delete("/:id", verifyAuthToken, async (req: Request, res: Response) => {
  try {
    const deleted = await productModel.delete(Number(req.params.id));
    res.json(deleted);
  } catch (err) {
    console.error('DELETE /products/:id error:', err);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

export default router;
