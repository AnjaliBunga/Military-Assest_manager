import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";

dotenv.config();

const demoUsers = [
  {
    name: "System Admin",
    email: "admin@mil.local",
    password: "Admin@123",
    role: "Admin",
    base: "HQ",
  },
  {
    name: "Base Commander",
    email: "commander@mil.local",
    password: "Commander@123",
    role: "Commander",
    base: "Alpha",
  },
  {
    name: "Logistics Officer",
    email: "logistics@mil.local",
    password: "Logistics@123",
    role: "Logistics",
    base: "Bravo",
  },
];

const seedUsers = async () => {
  try {
    await connectDB();

    for (const entry of demoUsers) {
      const hashedPassword = await bcrypt.hash(entry.password, 10);
      await User.findOneAndUpdate(
        { email: entry.email },
        {
          name: entry.name,
          email: entry.email,
          password: hashedPassword,
          role: entry.role,
          base: entry.base,
        },
        { upsert: true, returnDocument: "after", setDefaultsOnInsert: true }
      );
    }

    console.log("Demo users are ready.");
    process.exit(0);
  } catch (error) {
    console.error(`Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedUsers();
