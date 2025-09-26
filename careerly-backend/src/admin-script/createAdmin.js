// scripts/createAdmin.js

import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import User from "../models/user.model.js"; 
import bcrypt from "bcryptjs";

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const existingAdmin = await User.findOne({ role: "admin" });
  if (existingAdmin) {
    console.log("Admin already exists!");
    process.exit(0);
  }

  const hashedPassword = await bcrypt.hash("Admin@123", 10);
  const admin = new User({
    firstName: "Super",
    lastName: "Admin",
    email: "admin@jobportal.com",
    password: hashedPassword,
    role: "admin",
  });
delete admin.skills;
delete admin.subscription;

  await admin.save();
  console.log("Admin created successfully:", admin.email);
  process.exit(0);
};

createAdmin();
