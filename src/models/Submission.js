import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    formId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Form",
      required: true,
    },
    data: {
      type: Object, // Stores key:value pairs of field name & user input
      required: true,
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
    ip: {
      type: String,
    },
  },
  { versionKey: false }
);

const Submission = mongoose.model("Submission", submissionSchema);
export default Submission;
