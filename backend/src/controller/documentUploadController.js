import Document from "../models/DocumentModel.js";

export const documentUploadController = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "File not uploaded!" });
    }

    const { title, description } = req.body;

    const newDoc = new Document({
      title,
      description,
      filePath: `/documents/${req.file.filename}`,
    });

    await newDoc.save();

    res.json({ message: "Document uploaded successfully!", document: newDoc });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
