// // src/utils/pdfGenerator.js
// import PDFDocument from "pdfkit";
// import fs from "fs";

// export const generatePDF = (content, filePath) => {
//   return new Promise((resolve, reject) => {
//     const doc = new PDFDocument();
//     const stream = fs.createWriteStream(filePath);
//     doc.pipe(stream);

//     doc.text(content, { align: "left" });
//     doc.end();

//     stream.on("finish", () => resolve(filePath));
//     stream.on("error", (err) => reject(err));
//   });
// };