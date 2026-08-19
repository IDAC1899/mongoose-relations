/* eslint-disable prefer-destructuring */
const express = require('express');
const morgan = require('morgan');

const app = express();

const User = require('./models/user');
const Todo = require('./models/todo');

app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.send('<h1>Hello World</h1>');
});

app.get('/create-todo', async (req, res) => {
  const user = await User.findById('6a843a2e3ae7cff6e1bcddeb');

  try {
    const todoData = {
      text: `Learn JS ${Math.ceil(Math.random() * 10)}`,
      isComplete: !!(Math.ceil(Math.random() * 10) % 2),
      assignee: user._id,
    };

    const newTodo = await Todo.create(todoData);

    res.send(newTodo);
  } catch (err) {
    console.log(err);
  }
});

app.get('/todos', async (req, res) => {
  try {
    let allTodos = null;
    const isComplete = req.query.isComplete;

    if (isComplete === 'true') {
      allTodos = await Todo.find({
        isComplete: true,
      }).populate('assignee');
    } else {
      allTodos = await Todo.find();
      // easy get all info on the ref doc
      // allTodos = await Todo.find().populate('assignee');
      allTodos = await Todo.find().populate({ path: 'assignee', select: 'email' });
    }
    res.send(allTodos);
  } catch (err) {
    console.log(err);
  }
});

app.get('/search', async (req, res) => {
  const todo = await Todo.findOne({ 'subTasks.text': req.query.text });

  res.send(todo);
});

app.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;

    const todo = await Todo.findById(id);

    res.send(todo);
  } catch (err) {
    console.log(err);
  }
});

app.get('/:id/edit', async (req, res) => {
  try {
    const id = req.params.id;

    const payload = {
      text: `Learn JS AND HTML ${Math.ceil(Math.random() * 10)}`,
      isComplete: !!(Math.ceil(Math.random() * 10) % 2),
    };

    const updatedTodo = await Todo.findByIdAndUpdate(id, payload, { new: true });

    res.send(updatedTodo);
  } catch (err) {
    console.log(err);
  }
});

app.get('/:id/delete', async (req, res) => {
  try {
    const id = req.params.id;
    await Todo.findByIdAndDelete(id);
    res.send({ id: `${id}: deleted ` });
  } catch (err) {
    console.log(err);
  }
});

app.get('/:id/add-subtask', async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  const newSubtask = {
    text: 'PLEEEEEEEASE WORK, or i get m@d',
    isComplete: false,
  };

  todo.subTasks.push(newSubtask);

  await todo.save();

  res.send(todo);
});

app.get('/:id/subtasks/:subtaskId', async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  const subtask = todo.subTasks.id(req.params.subtaskId);

  res.send(subtask);
});

app.get('/:id/subtasks/:subtaskId/delete', async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  todo.subTasks.pull(req.params.subtaskId);

  await todo.save();

  res.send(todo);
});

app.get('/:id/subtasks/:subtaskId/update', async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  const subtask = todo.subTasks.id(req.params.subtaskId);

  subtask.text = 'HAHAAH I changerd it';
  subtask.isComplete = false;

  await todo.save();

  res.send(subtask);
});

app.get('/auth/register', async (req, res) => {
  const userData = {
    name: 'Alex',
    email: 'alex@mail.com',
  };
  const user = await User.create(userData);
  res.send(user);
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});