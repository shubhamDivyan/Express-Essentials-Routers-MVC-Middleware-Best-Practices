const express = require('express');
const app = express();

const adminRoutes = require('./routes/admin.routes');
const readerRoutes = require('./routes/reader.routes');
const loggerMiddleware = require('./middlewares/loggerMiddleware');

app.use(express.json());

app.use(loggerMiddleware);

// Routes
app.use('/admin', adminRoutes);
app.use('/reader', readerRoutes);

// Handle undefined routes
app.use((req, res) => {
  res.status(404).send('404 Not Found');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
