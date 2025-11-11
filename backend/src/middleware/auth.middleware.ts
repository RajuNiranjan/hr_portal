import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import { envConfig } from "../utils/env_config";

export const authMiddleware = (req:Request, res:Response, next:NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized: missing token" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, envConfig.JWT_ACCESS_SECRET);
    (req as any).user = decoded;
    next();
  } catch (error) {
    console.error("Invalid token:", error);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
