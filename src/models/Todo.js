// @ts-check
const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: { type: String, required: true, maxlength: 255 },
    description: { type: String, default: "" },
    dueDate: { type: Date },
    priority: { type: String, enum: ["low", "medium", "high"], default: "low" },
    status: {
      type: String,
      enum: ["pending", "completed"],
      default: "pending",
    },
    reminderEnabled: { type: Boolean, default: false },
    reminderTime: { type: Date, default: null },
    reminderSent: { type: Boolean, default: false }, // to avoid duplicate reminders
    completedAt: { type: Date, default: null },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Todo", todoSchema);
