import UploadService from "../services/uploadAvatar.service.js";

class UploadController {
  // Upload avatar or resume
  static async upload(req, res) {
    try {
      const fileData = await UploadService.processUpload(req.file);

      if (req.body.type === "avatar") {
        await UploadService.saveAvatar(req.user.id, fileData.fileId);
      }

      res.status(201).json({
        message: "File uploaded successfully",
        ...fileData,
      });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  // Download avatar or resume
  static async download(req, res) {
    try {
      const { fileId } = req.params;
      await UploadService.downloadFile(fileId, req.gfs, res);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
}

export default UploadController;
