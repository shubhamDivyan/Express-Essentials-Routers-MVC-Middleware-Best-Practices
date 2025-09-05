const express = require('express');
const router = express.Router();
const ticketController = require('../controllers/ticket.controller');
const dataCheckMiddleware = require('../middlewares/dataCheckMiddleware');

// Get all tickets
router.get('/', ticketController.getAllTickets);

// Get ticket by ID
router.get('/:id', ticketController.getTicketById);

// Create a ticket with validation middleware
router.post('/', dataCheckMiddleware, ticketController.createTicket);

// Update ticket (title, description, priority)
router.put('/:id', ticketController.updateTicket);

// Delete a ticket
router.delete('/:id', ticketController.deleteTicket);

// Resolve a ticket 
router.patch('/:id/resolve', ticketController.resolveTicket);

module.exports = router;
