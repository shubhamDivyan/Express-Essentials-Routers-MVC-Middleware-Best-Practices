const { readEmployees, writeEmployees } = require('../models/employeeModel');

function getAllEmployees(req, res) {
  const employees = readEmployees();
  res.json(employees);
}

function addEmployee(req, res) {
  const { name, position, department, salary, status } = req.body;
  
  if (!name || !position || !department || !salary) {
    return res.status(400).json({ error: 'Missing required employee fields' });
  }

  const employees = readEmployees();
  
  const newEmployee = {
    id: employees.length ? employees[employees.length - 1].id + 1 : 1,
    name,
    position,
    department,
    salary,
    status: status || 'active',
  };
  
  employees.push(newEmployee);
  writeEmployees(employees);
  res.status(201).json(newEmployee);
}

function updateEmployee(req, res) {
  const id = parseInt(req.params.id);
  const updates = req.body;
  const employees = readEmployees();
  
  const index = employees.findIndex(emp => emp.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Employee not found' });
  }
  
  employees[index] = { ...employees[index], ...updates, id };
  writeEmployees(employees);
  res.json(employees[index]);
}

function deleteEmployee(req, res) {
  const id = parseInt(req.params.id);
  let employees = readEmployees();
  const index = employees.findIndex(emp => emp.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Employee not found' });
  }
  
  employees = employees.filter(emp => emp.id !== id);
  writeEmployees(employees);
  res.status(204).send();
}

module.exports = {
  getAllEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee
};
