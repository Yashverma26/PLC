import express from "express";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// Example: Get papers (protected)
router.get("/", protect, (req, res) => {
  res.json({
    message: "You can access papers!",
    user: req.user
  });
});

export default router;
