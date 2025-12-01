const express = require("express");
const Document = require("../models/DocumentModel");
const router = express.Router();

router.get("/all", async (req, res) => {
  try {
    const docs = await Document.find().sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) {
    res.status(500).json({ message: "Error fetching documents" });
  }
});

module.exports = router;
