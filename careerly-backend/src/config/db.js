import mongoose from "mongoose";
import { GridFSBucket } from "mongodb";

export const connectDB = async (app) => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected With ${conn.connection.host} on Port ${process.env.PORT}`);

    // Create GridFS bucket for resumes and images
    const gfs = new GridFSBucket(conn.connection.db, {
      bucketName: "uploads",
    });

    // Make gfs accessible in controllers via app.locals
    if (app) app.locals.gfs = gfs;

  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
};
