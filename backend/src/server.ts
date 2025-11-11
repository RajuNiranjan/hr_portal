import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/db";
import { envConfig } from "./utils/env_config";
import { authRoute } from "./routes/auth.route";
import { employeRoute } from "./routes/employe.route";
import { seedUsers } from "./utils/seedUsers";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookieParser());

app.get("/", (_, res) => res.json({ message: "Welcome to HR Portal" }));
app.use("/api/v1/auth", authRoute);
app.use("/api/v1/employe", employeRoute);

app.listen(envConfig.PORT, async () => {
  console.log(`Server running at port: ${envConfig.PORT}`);
  await connectDB();
  await seedUsers();
});
