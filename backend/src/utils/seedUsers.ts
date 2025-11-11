import { UserModel } from "../models/user.model";
import { hashPassword } from "./helper";

export const seedUsers = async () => {
  try {
    const users = [
      {
        email: "admin@example.com",
        username: "admin",
        password: "Admin@123",
        role: "Admin",
      },
      {
        email: "editor@example.com",
        username: "editor",
        password: "Editor@123",
        role: "Editor",
      },
      {
        email: "viewer@example.com",
        username: "viewer",
        password: "Viewer@123",
        role: "Viewer",
      },
    ];

    for (const user of users) {
      const existingUser = await UserModel.findOne({ email: user.email });
      if (existingUser) {
        console.log(` User already exists: ${user.email}`);
        continue;
      }

      const hashedPassword = await hashPassword(user.password);
      await UserModel.create({ ...user, password: hashedPassword });
      console.log(`Seeded user: ${user.email}`);
    }

    console.log("🌱 User seeding completed.");
  } catch (err) {
    console.error("Error seeding users:", err);
  }
};
