const express = require("express");
const morgan = require("morgan");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const todoRoutes = require("./routes/todoRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleWare");
const scheduleReminders = require("./utils/cron");

const app = express();

app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);

// Health check
app.get("/api/health", (req, res) => res.json({ ok: true }));

// Error handlers
app.use(notFound);
app.use(errorHandler);

// Start cron tasks (reminders)
scheduleReminders();

module.exports = app;
