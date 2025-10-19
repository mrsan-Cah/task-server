const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  deadline: Date,
  status: { type: String, default: "Pending" },
  assignedTo: String,
});

module.exports = mongoose.model("Task", taskSchema);
