import Form from "../models/Form.js";

// ✅ Create a new form
export const createForm = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Both title and description are required.",
      });
    }

    const form = new Form({ title, description });
    await form.save();

    res.status(201).json({
      success: true,
      message: "Form created successfully.",
      form,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Get all forms
export const getForms = async (req, res) => {
  try {
    const forms = await Form.find().sort({ createdAt: -1 });
    res.json({ success: true, forms });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Get single form by ID
export const getFormById = async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) {
      return res
        .status(404)
        .json({ success: false, message: "Form not found." });
    }
    res.json({ success: true, form });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Update form metadata (title/description)
export const updateForm = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title && !description) {
      return res.status(400).json({
        success: false,
        message: "At least one field (title or description) must be provided.",
      });
    }

    const updatedForm = await Form.findByIdAndUpdate(
      req.params.id,
      { ...(title && { title }), ...(description && { description }) },
      { new: true, runValidators: true }
    );

    if (!updatedForm) {
      return res
        .status(404)
        .json({ success: false, message: "Form not found." });
    }

    res.json({
      success: true,
      message: "Form updated successfully.",
      form: updatedForm,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Delete form
export const deleteForm = async (req, res) => {
  try {
    const form = await Form.findByIdAndDelete(req.params.id);
    if (!form) {
      return res
        .status(404)
        .json({ success: false, message: "Form not found." });
    }
    res.json({ success: true, message: "Form deleted successfully." });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
