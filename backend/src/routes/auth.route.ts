import { Router } from "express";
import {
  loginController,
  refreshTokenController,
  registerController,
} from "../controllers/auth.controller";
import { validateSchema } from "../middleware/validateSchema.middleware";
import { loginSchema, registerSchema } from "../schema/auth.schema";

export const authRoute = Router();

authRoute.post("/register", validateSchema(registerSchema), registerController);
authRoute.post("/login", validateSchema(loginSchema), loginController);
authRoute.post("/refresh", refreshTokenController);

authRoute.post("/logout", (req, res) => {
  res.clearCookie("refresh_token", {
    httpOnly: true,
    sameSite: "strict",
  });
  return res.status(200).json({ message: "Logged out successfully." });
});
