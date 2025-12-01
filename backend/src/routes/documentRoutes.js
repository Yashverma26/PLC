import express from "express";
import fs from "fs";
import path from "path";
import { documentUploadController } from "../controller/documentUploadController.js";
import multer from "multer";
const router = express.Router();

// Upload route (your existing)
// const multer = require("multer");
const storage = multer.diskStorage({
  destination: "uploads/documents/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const pdfFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF allowed"), false);
  }
};

const upload = multer({ storage, fileFilter: pdfFilter });
router.post("/upload", upload.single("file"), documentUploadController);

// **New route to get all documents**
router.get("/all", (req, res) => {
  const dirPath = path.join(process.cwd(), "uploads/documents");
  fs.readdir(dirPath, (err, files) => {
    if (err) {
      return res.status(500).json({ message: "Unable to scan files" });
    }
    // Send back the list of files with relative paths
    const documents = files.map((file) => ({
      name: file,
      url: `/uploads/documents/${file}`,
    }));
    res.json(documents);
  });
});

export default router;
