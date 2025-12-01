import express from "express";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// Example protected route
router.get("/dashboard", protect, (req, res) => {
  res.json({
    message: "Welcome to your dashboard!",
    user: req.user
  });
});

export default router;

