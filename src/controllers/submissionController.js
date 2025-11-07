import Submission from "../models/Submission.js";

// Submit form response
export const submitForm = async (req, res) => {
  try {
    const { formId } = req.params;
    const data = req.body;

    if (!data || Object.keys(data).length === 0) {
      return res.status(400).json({ success: false, message: "Form data is empty" });
    }

    const submission = new Submission({
      formId,
      data,
      ip: req.ip,
    });

    await submission.save();
    res.status(201).json({ success: true, submission });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// List all submissions for a form (admin)
export const getSubmissions = async (req, res) => {
  try {
    const { formId } = req.params;
    const submissions = await Submission.find({ formId }).sort({ submittedAt: -1 });
    res.json({ success: true, submissions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
