const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());

const tasksFile = path.join(__dirname, 'tasks.json');

//  read tasks file
function readTasks() {
  try {
    const data = fs.readFileSync(tasksFile);
    return JSON.parse(data);
  } catch {
    return [];
  }
}

//  write tasks file
function writeTasks(tasks) {
  fs.writeFileSync(tasksFile, JSON.stringify(tasks, null, 2));
}

//  get all tasks
app.get('/tasks', (req, res) => {
  const tasks = readTasks();
  res.json(tasks);
});

// filter by tag
app.get('/tasks/filter', (req, res) => {
  const tag = req.query.tag;
  const tasks = readTasks();
  if (!tag) return res.status(400).json({ error: 'Tag query parameter required' });
const filtered = tasks.filter(task => 
  task.tag.trim().toLowerCase().includes(tag.trim().toLowerCase())
);
  res.json(filtered);
});

//  add new task
app.post('/tasks', (req, res) => {
  const { title, description, tag, priority, status } = req.body;
  if (!title || !tag) {
    return res.status(400).json({ error: 'Title and tag are required' });
  }
  const tasks = readTasks();
  const newTask = {
    id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
    title,
    description: description || '',
    tag,
    priority: priority || 'normal',
    status: status || 'pending',
  };
  tasks.push(newTask);
  writeTasks(tasks);
  res.status(201).json(newTask);
});

//  update task by id
app.put('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const tasks = readTasks();
  const taskIndex = tasks.findIndex(t => t.id == id);
  if (taskIndex === -1) return res.status(404).json({ error: 'Task not found' });

  const updatedTask = { ...tasks[taskIndex], ...req.body, id };
  tasks[taskIndex] = updatedTask;
  writeTasks(tasks);
  res.json(updatedTask);
});

// delete task by id
app.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  let tasks = readTasks();
  const taskIndex = tasks.findIndex(t => t.id === id);
  if (taskIndex === -1) return res.status(404).json({ error: 'Task not found' });

  tasks = tasks.filter(t => t.id !== id);
  writeTasks(tasks);
  res.status(204).send();
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Task Tracker App listening on port ${PORT}`);
});
