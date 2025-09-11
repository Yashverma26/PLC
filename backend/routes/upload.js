const express = require("express");
const multer = require("multer");
const path = require("path");
const router = express.Router();

// Configure multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// POST route to handle form submission
router.post("/submit", upload.single("file"), (req, res) => {
  const { title, description } = req.body;
  const file = req.file;

  if (!file) {
    return res.status(400).json({ error: "No file uploaded." });
  }

  // You can store this data in a database if needed
  const paperData = {
    title,
    description,
    filePath: `/uploads/${file.filename}`,
  };

  console.log("New submission:", paperData);

  return res.status(200).json({
    message: "Research paper submitted successfully!",
    data: paperData,
  });
});

module.exports = router;
