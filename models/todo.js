const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

const connect = async () => {
  await mongoose.connect(process.env.MONGODB_URI);

  console.log('Connected to MongoDB');
};

connect();

//  Schemas
const todoSchema = new mongoose.Schema({
  text: String,
  isComplete: Boolean,
});

// Init the model -= needs a name & a schema
const Todo = mongoose.model('Todo', todoSchema);

// share the model with the application
module.exports = Todo;
