// // src/utils/multer.js

// ===================================================================================================================
//  This is uploads folder setup ? you do not need to use, becoz you are using GridFs Data Storage in DB in config file 
// ===================================================================================================================

// import multer from "multer";
// import path from "path";
// import fs from "fs";

// // Create uploads folder if it doesn't exist
// const uploadDir = path.join(process.cwd(), "uploads");
// if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// // Multer storage config
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, uploadDir);
//   },
//   filename: function (req, file, cb) {
//     // Keep original name + timestamp
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     const ext = path.extname(file.originalname);
//     cb(null, file.fieldname + "-" + uniqueSuffix + ext);
//   },
// });

// // File filter (only PDFs and images allowed)
// const fileFilter = (req, file, cb) => {
//   const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];
//   if (allowedTypes.includes(file.mimetype)) {
//     cb(null, true);
//   } else {
//     cb(new Error("Invalid file type. Only PDF, JPEG, PNG allowed."), false);
//   }
// };

// // Export multer middleware
// const upload = multer({ storage, fileFilter, limits: { fileSize: 10 * 1024 * 1024 } }); // 10 MB max

// export default upload;
