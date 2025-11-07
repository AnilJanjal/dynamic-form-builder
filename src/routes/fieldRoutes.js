import express from "express";
import {
  createField,
  getFieldsByForm,
  updateField,
  deleteField,
} from "../controllers/fieldController.js";
import { adminAuth } from "../middleware/adminAuth.js";

const router = express.Router();

// Admin APIs for fields
router.post("/:formId", adminAuth, createField);      // Create field for a form
router.put("/:id", adminAuth, updateField);           // Update a field
router.delete("/:id", adminAuth, deleteField);        // Delete a field

// Public API
router.get("/:formId", getFieldsByForm);   // Get all fields for a form

export default router;
