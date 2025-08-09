const Joi = require("joi");

// Create Todo Schema
const createTodoSchema = Joi.object({
  title: Joi.string().min(3).max(100).required().messages({
    "string.empty": "Title is required",
    "string.min": "Title must be at least 3 characters",
    "string.max": "Title must be at most 100 characters",
  }),
  description: Joi.string().allow("").max(500).messages({
    "string.max": "Description must be at most 500 characters",
  }),
  dueDate: Joi.date().optional(),
  priority: Joi.string()
    .valid("low", "medium", "high")
    .default("medium")
    .messages({
      "any.only": "Priority must be low, medium, or high",
    }),
  status: Joi.string()
    .valid("pending", "in-progress", "completed")
    .default("pending"),
  reminderEnabled: Joi.boolean().default(false),
  reminderTime: Joi.date().optional(),
});

// Update Todo Schema
const updateTodoSchema = Joi.object({
  title: Joi.string().min(3).max(100).optional(),
  description: Joi.string().allow("").max(500).optional(),
  dueDate: Joi.date().optional(),
  priority: Joi.string().valid("low", "medium", "high").optional(),
  status: Joi.string().valid("pending", "in-progress", "completed").optional(),
  reminderEnabled: Joi.boolean().optional(),
  reminderTime: Joi.date().optional(),
}).min(1); // Must provide at least one field

module.exports = {
  createTodoSchema,
  updateTodoSchema,
};
