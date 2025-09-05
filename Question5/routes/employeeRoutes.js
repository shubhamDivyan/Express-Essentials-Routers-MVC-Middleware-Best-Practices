// routes/employeeRoutes.js
const express = require('express');
const router = express.Router();

const {
  getAllEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
} = require('../controllers/employeeController');

const roleCheck = require('../middleware/roleCheckMiddleware');

router.get('/employees', roleCheck(['admin', 'hr']), getAllEmployees);

router.post('/employees', roleCheck(['admin']), addEmployee);

router.put('/employees/:id', roleCheck(['admin', 'hr']), updateEmployee);

router.delete('/employees/:id', roleCheck(['admin']), deleteEmployee);

module.exports = router;
