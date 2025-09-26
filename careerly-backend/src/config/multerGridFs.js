import dotenv from "dotenv";
dotenv.config(); 

import multer from "multer";
import { GridFsStorage } from "@lenne.tech/multer-gridfs-storage";

const mongoURI = process.env.MONGO_URI;

if (!mongoURI) {
  throw new Error("MONGO_URI is not defined in .env file");
}

const storage = new GridFsStorage({
  url: mongoURI,
  file: (req, file) => ({
    bucketName: "uploads", // files stored in MongoDB collections: uploads.files & uploads.chunks
    filename: `${file.originalname}-${Date.now()}`,
  }),
});

const upload = multer({ storage });

export default upload;
