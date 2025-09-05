const { readTodos, writeTodos } = require('../models/todo.model');

exports.getAllTodos = (req, res) => {
    const todos = readTodos();
    res.json(todos);
}

exports.addTodo = (req, res) => {
    const todos = readTodos();
    const { title, completed } = req.body;
    if (!title || typeof completed !== 'boolean') {
        return res.status(400).json({ message: 'Invalid todo data' });
    }
    const id = todos.length > 0 ? todos[todos.length - 1].id + 1 : 1;
    const newTodo = { id, title, completed };
    todos.push(newTodo);
    writeTodos(todos);  
    res.status(201).json(newTodo);
}

exports.updateTodo = (req, res) => {
    const todos = readTodos();
    const id = parseInt(req.params.id, 10);   
    if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid ID" });
    }
    const idx = todos.findIndex(t => t.id === id);
    if (idx === -1) {
        return res.status(404).json({ message: 'Todo not found' });
    }
    const updated = { ...todos[idx], ...req.body };
    todos[idx] = updated;
    writeTodos(todos);
    res.json(updated);
}

exports.deleteTodo = (req, res) => {
    const todos = readTodos();
    const id = parseInt(req.params.id, 10);   
    if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid ID" });
    }
    const idx = todos.findIndex(t => t.id === id);
    if (idx === -1) {
        return res.status(404).json({ message: 'Todo not found' });  
    }
    todos.splice(idx, 1);
    writeTodos(todos);
    res.json({ message: 'Todo deleted' });
}

exports.searchTodos = (req, res) => {
    const { q } = req.query;
    if (!q) {
        return res.status(400).json({ message: 'Query is missing' }); 
    }
    const todos = readTodos();
    const filtered = todos.filter(t =>
        t.title.toLowerCase().includes(q.trim().toLowerCase())
    );
    if (filtered.length === 0) {
        return res.json({ message: 'No todos found' });
    }
    res.json(filtered);
}
