import express from "express";
import {
  createForm,
  getForms,
  getFormById,
  updateForm,
  deleteForm,
} from "../controllers/formController.js";
import { adminAuth } from "../middleware/adminAuth.js";

const router = express.Router();

// ✅ Admin APIs
router.post("/", adminAuth, createForm);          // Create form
router.put("/:id", adminAuth, updateForm);        // Update form metadata (title/description)
router.delete("/:id", adminAuth, deleteForm);     // Delete form

// ✅ Public APIs
router.get("/", getForms);                        // List all forms
router.get("/:id", getFormById);                  // Get a single form by ID

export default router;
