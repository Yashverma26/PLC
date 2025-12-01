import dotenv from "dotenv";
import connectDB from "./config/db.js";
import app from "./app.js";
import documentRoutes from "./routes/documentRoutes.js";
import express from "express";

dotenv.config();

// DB
connectDB();

app.use("/uploads/documents", express.static("uploads/documents"));

// Mount document routes
app.use("/api/documents", documentRoutes);
// Server
app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
