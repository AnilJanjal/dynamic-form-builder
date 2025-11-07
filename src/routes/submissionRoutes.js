import express from "express";
import Submission from "../models/Submission.js";
import Field from "../models/Field.js";
import { adminAuth } from "../middleware/adminAuth.js";

const router = express.Router();

// 📌 Public: Submit a form
// POST /api/submissions/:formId
router.post("/:formId", async (req, res) => {
  try {
    const { formId } = req.params;
    const submissionData = req.body;

    // Fetch all fields for this form
    const fields = await Field.find({ formId });

    const errors = [];

    fields.forEach(field => {
      const value = submissionData[field.name];

      // Required validation
      if (field.required && (value === undefined || value === "")) {
        errors.push(`${field.label} is required`);
      }

      // Type validation
      if (value && field.type === "number" && isNaN(Number(value))) {
        errors.push(`${field.label} must be a number`);
      }
      if (value && field.type === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) errors.push(`${field.label} must be a valid email`);
      }
      if (value && field.validation?.regex) {
        const regex = new RegExp(field.validation.regex);
        if (!regex.test(value)) errors.push(`${field.label} is invalid`);
      }
      if (value && field.type === "number") {
        if (field.validation?.min !== undefined && Number(value) < field.validation.min) {
          errors.push(`${field.label} must be at least ${field.validation.min}`);
        }
        if (field.validation?.max !== undefined && Number(value) > field.validation.max) {
          errors.push(`${field.label} must be at most ${field.validation.max}`);
        }
      }
    });

    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors.join(", ") });
    }

    // Save submission
    const submission = await Submission.create({
      formId,
      data: submissionData,
      ip: req.ip
    });

    res.json({ success: true, submission });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// 📌 Admin: Get all submissions for a form
// GET /api/submissions/:formId
router.get("/:formId", adminAuth, async (req, res) => {
  try {
    const { formId } = req.params;
    const submissions = await Submission.find({ formId }).sort({ createdAt: -1 });
    res.json({ success: true, submissions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// 📌 Admin: Delete a submission by ID
// DELETE /api/submissions/:id
router.delete("/:id", adminAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const submission = await Submission.findByIdAndDelete(id);
    if (!submission) {
      return res.status(404).json({ success: false, message: "Submission not found" });
    }
    res.json({ success: true, message: "Submission deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});


export default router;
