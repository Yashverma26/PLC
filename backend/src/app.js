import express from "express";
import cors from "cors";
import contactRoutes from "./routes/contact.route.js";
import authRoutes from "./routes/auth.routes.js";
import papersRoutes from "./routes/papers.routes.js";
 import documentRoutes from "./routes/documentRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/contact", contactRoutes);
app.use("/api/auth", authRoutes);
// app.use("/api/protected", protectedRoutes);
app.use("/api/papers", papersRoutes);
app.use("/documents", express.static("documents"));
app.use("/uploads", express.static("uploads"));
app.use("/uploads/documents", express.static("uploads/documents"));


// Serve PDF files
app.use("/uploads/documents", express.static("uploads/documents"));

// Mount document routes
app.use("/api/documents", documentRoutes);

export default app;
