const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, minlength: 3 },
    description: { type: String, maxLength: 200 },
    dueDate: { type: Date, required: true },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Low",
    },
    status: {
      type: String,
      enum: ["Pending", "Completed"],
      default: "Pending",
    },
    estimatedHours: { type: Number, required: true },
    externalUrl: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);
