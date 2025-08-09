const cron = require("node-cron");
const Todo = require("../models/Todo");

module.exports = function scheduleReminders() {
  // Run every minute (for demo). In prod you might run every 5 mins or hourly.
  cron.schedule(
    "*/1 * * * *",
    async () => {
      try {
        const now = new Date();
        // Find reminders not yet sent and whose time is due or passed
        const todos = await Todo.find({
          reminderEnabled: true,
          reminderSent: false,
          reminderTime: { $lte: now },
        }).populate("userId", "email name");

        for (const t of todos) {
          // Mock "send" — log to console or integrate with email/SMS provider
          console.log(
            `Reminder -> User: ${t.userId.email} | Todo: ${t.title} | Due: ${t.reminderTime}`
          );

          // Mark as sent
          t.reminderSent = true;
          await t.save();
        }
      } catch (err) {
        console.error("Error in reminder cron:", err);
      }
    },
    {
      scheduled: true,
    }
  );
};
