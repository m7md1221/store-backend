import { Request, Response, Router } from "express";
import { UserModel } from "../models/user";
import jwt from "jsonwebtoken";
import { verifyAuthToken } from "../middleware/auth";

const router = Router();
const userModel = new UserModel();

// People may change or delete only their own account.
const isSelf = (req: Request, res: Response): boolean =>
  Number(req.params.id) === res.locals.userId;

// GET all users (Protected)
router.get("/", verifyAuthToken, async (req: Request, res: Response) => {
  try {
    const users = await userModel.index();
    res.json(users);
  } catch (err) {
    console.error('GET /users error:', err);
    res.status(500).json({ error: 'Failed to retrieve users' });
  }
});

// GET user by ID (Protected)
router.get("/:id", verifyAuthToken, async (req: Request, res: Response) => {
  try {
    const user = await userModel.show(Number(req.params.id));
    res.json(user);
  } catch (err) {
    console.error('GET /users/:id error:', err);
    res.status(500).json({ error: 'Failed to retrieve user' });
  }
});

// CREATE user (Signup)
router.post("/", async (req: Request, res: Response) => {
  try {
    const user = await userModel.create(req.body);

    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.TOKEN_SECRET as string
    );

    res.json({ user, token });
  } catch (err) {
    console.error('POST /users error:', err);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// LOGIN user
router.post("/login", async (req: Request, res: Response) => {
  try {
    const username = req.body.username;
    const password = req.body.password;

    const user = await userModel.authenticate(username, password);

    if (!user) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.TOKEN_SECRET as string
    );

    res.json({ token });
  } catch (err) {
    console.error('POST /users/login error:', err);
    res.status(500).json({ error: 'Failed to login' });
  }
});

// UPDATE user (Protected)
router.put("/:id", verifyAuthToken, async (req: Request, res: Response) => {
  if (!isSelf(req, res)) {
    return res.status(403).json({ error: "You can only update your own account" });
  }
  try {
    const updated = await userModel.update(Number(req.params.id), req.body);
    res.json(updated);
  } catch (err) {
    console.error('PUT /users/:id error:', err);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// DELETE user (Protected)
router.delete("/:id", verifyAuthToken, async (req: Request, res: Response) => {
  if (!isSelf(req, res)) {
    return res.status(403).json({ error: "You can only delete your own account" });
  }
  try {
    const deleted = await userModel.delete(Number(req.params.id));
    res.json(deleted);
  } catch (err) {
    console.error('DELETE /users/:id error:', err);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

export default router;
