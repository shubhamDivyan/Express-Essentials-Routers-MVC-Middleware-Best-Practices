const fs = require('fs');
const path = require('path');
const employeesFile = path.join(__dirname, '..', 'employees.json');

function readEmployees() {
  try {
    const data = fs.readFileSync(employeesFile, 'utf-8');
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

function writeEmployees(employees) {
  fs.writeFileSync(employeesFile, JSON.stringify(employees, null, 2));
}

module.exports = { readEmployees, writeEmployees };
