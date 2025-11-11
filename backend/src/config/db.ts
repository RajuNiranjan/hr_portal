import mongoose from "mongoose";
import { envConfig } from "../utils/env_config";

export const connectDB = async () => {
  try {
    await mongoose.connect(envConfig.MONGO_URI);
    console.log("Connected to Database");
  } catch (err) {
    console.error("Database connection error:", err);
    process.exit(1);
  }
};
