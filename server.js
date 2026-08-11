/* eslint-disable prefer-destructuring */
const express = require('express');
const morgan = require('morgan');

const app = express();

const Todo = require('./models/todo');

app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.send('<h1>Hello World</h1>');
});

app.get('/create-todo', async (req, res) => {
  try {
    const todoData = {
      text: `Learn JS ${Math.ceil(Math.random() * 10)}`,
      isComplete: !!(Math.ceil(Math.random() * 10) % 2),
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
      });
    } else {
      allTodos = await Todo.find();
    }
    res.send(allTodos);
  } catch (err) {
    console.log(err);
  }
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

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
