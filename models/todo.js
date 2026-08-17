// models/todo.js
const mongoose = require('mongoose');

// Sub-documents have their own schema, but are NOT compiled into a model,
// because they are not saved to their own collection.
const subtaskSchema = new mongoose.Schema({
  text: String,
  isComplete: Boolean,
});

const todoSchema = new mongoose.Schema({
  text: String,
  isComplete: Boolean,
  subtasks: [subtaskSchema], // embedded subtask schema
  // Referencing: holds the ObjectId of a document in the User collection
  assignee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
});

const Todo = mongoose.model('Todo', todoSchema);

module.exports = Todo;