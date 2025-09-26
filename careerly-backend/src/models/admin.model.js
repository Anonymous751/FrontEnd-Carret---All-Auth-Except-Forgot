// src/models/admin.model.js
import mongoose from "mongoose";
import { Schema } from "mongoose";

const AdminSchema = new Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, index: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, default: "admin", enum: ["admin"] },
  },
  { timestamps: true }
);

// Index for quick query on creation date
AdminSchema.index({ createdAt: -1 });

const Admin = mongoose.model("Admin", AdminSchema);
export default Admin;
