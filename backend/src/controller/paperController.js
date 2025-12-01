import Paper from "../models/Paper.js";

export const uploadPaper = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No PDF file uploaded!" });
    }

    const { title, description } = req.body;

    const newPaper = new Paper({
      title,
      description,
      pdfUrl: `/uploads/${req.file.filename}`,
    });

    await newPaper.save();

    res.json({
      message: "Paper uploaded successfully!",
      paper: newPaper,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
