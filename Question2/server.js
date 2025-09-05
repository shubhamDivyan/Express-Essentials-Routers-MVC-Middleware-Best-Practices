const express = require('express');
const app = express();
const ticketRoutes = require('./routes/ticket.routes');

app.use(express.json());

app.use('/tickets', ticketRoutes);

// Handle undefined routes with 404
app.use((req, res) => {
  res.status(404).send('404 Not Found');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
