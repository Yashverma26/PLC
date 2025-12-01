import express from "express";
import { saveContact } from "../controller/contact.controller.js";

const router = express.Router();

// POST -> /api/contact/submit
router.post("/submit", saveContact);

export default router;
