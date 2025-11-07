import mongoose from "mongoose";

const fieldSchema = new mongoose.Schema(
  {
    formId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Form",
      required: true,
    },
    label: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ["text", "textarea", "number", "email", "date", "checkbox", "radio", "select"],
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    required: {
      type: Boolean,
      default: false,
    },
    options: {
      type: [String], // for radio, checkbox, select
      default: [],
    },
    validation: {
      min: Number,
      max: Number,
      regex: String,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true, versionKey: false }
);

const Field = mongoose.model("Field", fieldSchema);
export default Field;
