import { envConfig } from "./env_config";
import jwt, { Secret, SignOptions } from "jsonwebtoken";
import bcrypt from "bcrypt";

type JwtExpiry = `${number}${"s" | "m" | "h" | "d"}` | number;

interface JwtPayload {
  [key: string]: any;
}

export const genAccessToken = (payload: JwtPayload): string => {
  const secret = envConfig.JWT_ACCESS_SECRET;
  if (!secret) throw new Error("Missing JWT_ACCESS_SECRET");

  const options: SignOptions = {
    expiresIn: envConfig.ACCESS_EXPIRES_IN as JwtExpiry,
  };

  return jwt.sign(payload, secret as Secret, options);
};

export const genRefreshToken = (payload: JwtPayload): string => {
  const secret = envConfig.JWT_REFRESH_SECRET;
  if (!secret) throw new Error("Missing JWT_REFRESH_SECRET");

  const options: SignOptions = {
    expiresIn: envConfig.REFRESH_EXPIRES_IN as JwtExpiry,
  };

  return jwt.sign(payload, secret as Secret, options);
};

export const hashPassword = (password: string): string => {
  const salt = bcrypt.genSaltSync(10);
  return bcrypt.hashSync(password, salt);
};

export const verifyPassword = (password: string, hash: string): boolean => {
  return bcrypt.compareSync(password, hash);
};
