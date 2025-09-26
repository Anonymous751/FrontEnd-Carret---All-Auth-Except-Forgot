import User from "../models/user.model.js"; // <-- add this

class UploadService {
  static async saveAvatar(userId, fileId) {
    const user = await User.findById(userId); // now User is defined
    if (!user) throw new Error("User not found");

    user.avatarId = fileId;
    await user.save();
    return user;
  }

  static async processUpload(file) {
    if (!file) throw new Error("No file uploaded");
    return {
      fileId: file.id,
      filename: file.filename,
      contentType: file.contentType,
    };
  }

  static async downloadFile(fileId, gfs, res) {
    const mongoose = require("mongoose");
    const objectId = new mongoose.Types.ObjectId(fileId);
    const files = await gfs.find({ _id: objectId }).toArray();

    if (!files || files.length === 0) throw new Error("File not found");

    const file = files[0];
    res.set("Content-Type", file.contentType || "application/octet-stream");
    res.set("Content-Disposition", `attachment; filename="${file.filename || "file"}"`);

    gfs.openDownloadStream(objectId).pipe(res);
  }
}

export default UploadService;