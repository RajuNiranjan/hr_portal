import { config } from "dotenv";

config();

const requiredENV = [
  "PORT",
  "MONGO_URI",
  "JWT_ACCESS_SECRET",
  "JWT_REFRESH_SECRET",
  "ACCESS_EXPIRES_IN",
  "REFRESH_EXPIRES_IN",
];

for (let key of requiredENV) {
  if (!process.env[key]) {
    throw new Error(`Missing required ENV ${key}`);
  }
}

export const envConfig = {
  PORT: process.env.PORT!,
  MONGO_URI: process.env.MONGO_URI!,
  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET!,
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET!,
  ACCESS_EXPIRES_IN: process.env.ACCESS_EXPIRES_IN!,
  REFRESH_EXPIRES_IN: process.env.REFRESH_EXPIRES_IN!,
};
