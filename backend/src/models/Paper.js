import mongoose from "mongoose";

const paperSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  pdfUrl: {
    type: String,
    required: true,
  },
  uploadedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Paper", paperSchema);
