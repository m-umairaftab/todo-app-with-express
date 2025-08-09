const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleWare");
const validate = require("../middleware/validate");
const {
  createTodoSchema,
  updateTodoSchema,
} = require("../validations/todoValidations");
const {
  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
} = require("../controllers/todoController");

router
  .route("/")
  .post(protect, validate(createTodoSchema), createTodo)
  .get(protect, getTodos);

router
  .route("/:id")
  .get(protect, getTodoById)
  .put(protect, validate(updateTodoSchema), updateTodo)
  .delete(protect, deleteTodo);

module.exports = router;
