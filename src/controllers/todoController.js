const Todo = require("../models/Todo");
const asyncHandler = require("express-async-handler");

// POST /api/todos
exports.createTodo = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    dueDate,
    priority,
    status,
    reminderEnabled,
    reminderTime,
  } = req.body;

  if (!title) {
    res.status(400);
    throw new Error("Title is required");
  }

  const todo = new Todo({
    userId: req.user.id,
    title,
    description,
    dueDate,
    priority,
    status,
    reminderEnabled,
    reminderTime,
  });

  await todo.save();
  res.status(201).json(todo);
});

// GET /api/todos
// supports: page, limit, status, priority, search, sortBy, order
exports.getTodos = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    status,
    priority,
    search,
    sortBy = "createdAt",
    order = "desc",
  } = req.query;

  const filter = { userId: req.user.id };

  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const sortObj = { [sortBy]: order === "asc" ? 1 : -1 };

  const [todos, total] = await Promise.all([
    Todo.find(filter).sort(sortObj).skip(skip).limit(Number(limit)),
    Todo.countDocuments(filter),
  ]);

  res.json({
    todos,
    total,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
  });
});

// GET /api/todos/:id
exports.getTodoById = asyncHandler(async (req, res) => {
  const todo = await Todo.findOne({ _id: req.params.id, userId: req.user.id });
  if (!todo) {
    res.status(404);
    throw new Error("Todo not found");
  }
  res.json(todo);
});

// PUT /api/todos/:id
exports.updateTodo = asyncHandler(async (req, res) => {
  const todo = await Todo.findOne({ _id: req.params.id, userId: req.user.id });
  if (!todo) {
    res.status(404);
    throw new Error("Todo not found");
  }

  const fields = [
    "title",
    "description",
    "dueDate",
    "priority",
    "status",
    "reminderEnabled",
    "reminderTime",
  ];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) todo[f] = req.body[f];
  });

  // handle completedAt
  if (req.body.status === "completed" && !todo.completedAt) {
    todo.completedAt = new Date();
  } else if (req.body.status === "pending") {
    todo.completedAt = null;
  }

  await todo.save();
  res.json(todo);
});

// DELETE /api/todos/:id
exports.deleteTodo = asyncHandler(async (req, res) => {
  const todo = await Todo.findOneAndDelete({
    _id: req.params.id,
    userId: req.user.id,
  });
  if (!todo) {
    res.status(404);
    throw new Error("Todo not found");
  }
  res.json({ message: "Todo deleted" });
});
