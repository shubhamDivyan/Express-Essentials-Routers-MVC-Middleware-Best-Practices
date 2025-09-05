const { readTickets, writeTickets } = require('../models/ticket.model');

exports.getAllTickets = (req, res) => {
  const tickets = readTickets();
  res.json(tickets);
};

exports.getTicketById = (req, res) => {
  const tickets = readTickets();
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid ticket ID" });
  const ticket = tickets.find(t => t.id === id);
  if (!ticket) return res.status(404).json({ error: "Ticket not found" });
  res.json(ticket);
};

exports.createTicket = (req, res) => {
  const tickets = readTickets();
  const { title, description, priority, user } = req.body;

  // Default status is "pending"
  const newTicket = {
    id: tickets.length > 0 ? tickets[tickets.length - 1].id + 1 : 1,
    title,
    description,
    priority,
    user,
    status: "pending"
  };
  tickets.push(newTicket);
  writeTickets(tickets);

  res.status(201).json(newTicket);
};

exports.updateTicket = (req, res) => {
  const tickets = readTickets();
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid ticket ID" });

  const idx = tickets.findIndex(t => t.id === id);
  if (idx === -1) return res.status(404).json({ error: "Ticket not found" });

  // Only allow updating title, description, priority
  const { title, description, priority } = req.body;

  if (title !== undefined) tickets[idx].title = title;
  if (description !== undefined) tickets[idx].description = description;
  if (priority !== undefined) tickets[idx].priority = priority;

  writeTickets(tickets);
  res.json(tickets[idx]);
};

exports.deleteTicket = (req, res) => {
  const tickets = readTickets();
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid ticket ID" });

  const idx = tickets.findIndex(t => t.id === id);
  if (idx === -1) return res.status(404).json({ error: "Ticket not found" });

  tickets.splice(idx, 1);
  writeTickets(tickets);
  res.json({ message: "Ticket deleted" });
};

exports.resolveTicket = (req, res) => {
  const tickets = readTickets();
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid ticket ID" });

  const ticket = tickets.find(t => t.id === id);
  if (!ticket) return res.status(404).json({ error: "Ticket not found" });

  if (ticket.status === "resolved") {
    return res.status(400).json({ message: "Ticket already resolved" });
  }

  ticket.status = "resolved";
  writeTickets(tickets);
  res.json(ticket);
};
