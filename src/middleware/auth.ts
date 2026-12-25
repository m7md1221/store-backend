import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const verifyAuthToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(" ")[1]; // Bearer <token>

    const payload = jwt.verify(
      token as string,
      process.env.TOKEN_SECRET as string
    ) as { id: number };
    // Handlers use this to check who owns the record.
    res.locals.userId = payload.id;
    next();
  } catch (err) {
    res.status(401).json({ error: "Access denied, invalid token" });
  }
};
