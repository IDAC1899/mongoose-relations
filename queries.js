/* eslint-disable no-console */
/* eslint-disable no-use-before-define */

/*------------------------------ Starter Code ------------------------------*/

const dotenv = require('dotenv');

dotenv.config();

const mongoose = require('mongoose');
const Todo = require('./models/todo.js');
const User = require('./models/user.js');

const connect = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  await runQueries();

  await mongoose.disconnect();
  console.log('Disconnected from MongoDB');

  process.exit();
};

connect();

/*----------------------------- Query Functions -----------------------------*/

// --- Todos ---

const createTodo = async () => {
  const todoData = {
    text: 'Learn React',
    isComplete: false,
  };

  const todo = await Todo.create(todoData);
  console.log('New todo:', todo);
};

const findTodos = async () => {
  // .populate() replaces the assignee ObjectId with the real user document
  const todos = await Todo.find({}).populate('assignee');
  console.log('All todos:', todos);
};

// --- Embedding ---

const createSubtask = async () => {
  // Look up the todo by id, assign the returned object to `todo`
  const todoId = '6a836f3853cae3743afb343a';
  const todo = await Todo.findById(todoId);

  const subtaskData = {
    text: 'Learn how props work',
    isComplete: false,
  };

  // Push the new sub-task data into the subtasks array on the todo:
  todo.subtasks.push(subtaskData);
  // Save the parent document:
  await todo.save();
  console.log('Modified todo:', todo);
};

// --- Locating embedded subdocuments ---

const findSubtask = async () => {
  const todoId = '6a836f3853cae3743afb343a';
  const subtaskId = '6a83709b63d8cb89e2e82670';

  const todo = await Todo.findById(todoId);
  const subtask = todo.subtasks.id(subtaskId);

  console.log('Subdocument:', subtask);
};

// --- Updating embedded subdocuments ---

const updateSubtask = async () => {
  const todoId = '6a836f3853cae3743afb343a';
  const subtaskId = '6a83709b63d8cb89e2e82670';

  const todo = await Todo.findById(todoId);
  const subtask = todo.subtasks.id(subtaskId);

  subtask.isComplete = true;
  await todo.save();

  console.log('Updated document:', todo);
};

// --- Removing embedded subdocuments ---

const removeSubtask = async () => {
  const todoId = '6a836f3853cae3743afb343a';
  const subtaskId = '6a83709b63d8cb89e2e82670';

  const todo = await Todo.findById(todoId);
  todo.subtasks.pull(subtaskId);
  await todo.save();

  console.log('Updated document:', todo);
};

// --- Finding a parent from the child ---

const findParentAndRemoveSubtask = async () => {
  const foundTodo = await Todo.findOne({
    'subtasks.text': 'Learn how props work',
  });

  const foundSubtask = foundTodo.subtasks.find((subtask) => {
    return subtask.text === 'Learn how props work';
  });

  foundSubtask.deleteOne();

  await foundTodo.save();
  console.log('Updated todo:', foundTodo);
};

// --- Referencing ---

const createUser = async () => {
  const userData = {
    name: 'Alex',
    email: 'alex@mail.com',
  };

  const user = await User.create(userData);
  console.log('New user:', user);
};

const assignTodo = async () => {
  const todoId = '6a836f3853cae3743afb343a';
  const userId = 'PASTE_A_REAL_USER_ID_HERE';

  const updatedTodo = await Todo.findByIdAndUpdate(
    todoId,
    { assignee: userId },
    { new: true }
  );

  console.log('Updated document:', updatedTodo);
};

/*------------------------------- Run Queries -------------------------------*/

const runQueries = async () => {
  console.log('Queries running.');

  // Uncomment ONE at a time as you work through the lessons.
  // await createTodo();
  // await createSubtask();
  // await findSubtask();
  // await updateSubtask();
  // await removeSubtask();
  // await findParentAndRemoveSubtask();
  await createUser();
  // await assignTodo();
  // await findTodos();
};