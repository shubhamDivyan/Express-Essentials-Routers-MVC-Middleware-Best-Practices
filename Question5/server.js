const express = require('express');
const app = express();

const employeeRoutes = require('./routes/employeeRoutes');
const logger = require('./middleware/loggerMiddleware');

app.use(express.json());
app.use(logger);

app.use(employeeRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Employee management server running on port ${PORT}`);
});
