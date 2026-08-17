// models/todo.js
const mongoose = require('mongoose');

// Embedded data schema.
// Sub-documents get their own schema, but are NOT compiled into a model,
// because they are not saved to their own collection.
const subtaskSchema = new mongoose.Schema({
  text: String,
  isComplete: Boolean,
});

const todoSchema = new mongoose.Schema({
  text: String,
  isComplete: Boolean,
  // Embedding: an array of sub-documents that conform to subtaskSchema
  subtasks: [subtaskSchema],
  // Referencing: holds the ObjectId of a document in the User collection
  assignee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to the User model
  },
});

const Todo = mongoose.model('Todo', todoSchema);

module.exports = Todo;