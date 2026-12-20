require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const booksRouter = require('./routes/books');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`${timestamp}  ${req.method.padEnd(6)} ${req.originalUrl}`);
  next();
});

app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/books', booksRouter);

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    service: 'Online Bookstore Management API',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString()
  });
});

app.use('/api/*', (req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} was not found.` });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use((error, req, res, next) => {
  console.error(error);

  if (error instanceof SyntaxError && error.status === 400 && Object.prototype.hasOwnProperty.call(error, 'body')) {
    return res.status(400).json({ success: false, message: 'Request body must contain valid JSON.' });
  }

  if (error.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Please correct the highlighted book fields.',
      errors: Object.values(error.errors).map((item) => item.message)
    });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({ success: false, message: 'The supplied book ID is invalid.' });
  }

  if (error.code === 11000) {
    return res.status(400).json({ success: false, message: 'A book with those unique details already exists.' });
  }

  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || 'Something went wrong on the server.'
  });
});

async function connectDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    console.log('MongoDB connected');
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    console.error('The server is still running. Start MongoDB, then retry the API request.');
  }
}

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Bookstore server running at http://localhost:${PORT}`);
    connectDatabase();
  });
}

module.exports = app;
