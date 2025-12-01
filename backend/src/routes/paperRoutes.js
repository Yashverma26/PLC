import express from "express";
import multer from "multer";
import { uploadPaper } from "../controller/paperController.js";

const router = express.Router();

// Configure multer storage
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

// Only PDF allowed
const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") cb(null, true);
  else cb(new Error("Only PDF files allowed!"), false);
};

const upload = multer({ storage, fileFilter });

// Route
// router.post("/upload", upload.single("pdf"), uploadPaper);

router.post("/upload", upload.single("pdf"), (req, res, next) => {
  console.log("BODY:", req.body);
  console.log("FILE:", req.file);
  next();
}, uploadPaper);


export default router;
