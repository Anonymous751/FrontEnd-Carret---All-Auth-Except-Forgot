import mongoose from "mongoose";
import { GridFSBucket } from "mongodb";


export const attachGFS = (req, res, next) => {
  if (!mongoose.connection.db) {
    return next(new Error("MongoDB connection not ready"));
  }

  req.gfs = new GridFSBucket(mongoose.connection.db, {
    bucketName: "uploads",
  });

  next();
};