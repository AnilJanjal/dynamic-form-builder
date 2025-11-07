import Field from "../models/Field.js";

// Create field
export const createField = async (req, res) => {
  try {
    const { formId } = req.params;
    const field = new Field({ formId, ...req.body });
    await field.save();
    res.status(201).json({ success: true, field });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all fields for a form
export const getFieldsByForm = async (req, res) => {
  try {
    const { formId } = req.params;
    const fields = await Field.find({ formId }).sort({ order: 1 });
    res.json({ success: true, fields });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update field
export const updateField = async (req, res) => {
  try {
    const field = await Field.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!field) return res.status(404).json({ success: false, message: "Field not found" });
    res.json({ success: true, field });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete field
export const deleteField = async (req, res) => {
  try {
    const field = await Field.findByIdAndDelete(req.params.id);
    if (!field) return res.status(404).json({ success: false, message: "Field not found" });
    res.json({ success: true, message: "Field deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
