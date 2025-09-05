const { readBooks } = require('../models/book.model');

function returnCheckMiddleware(req, res, next) {
  const books = readBooks();
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) return res.status(400).json({ error: 'Invalid book ID' });

  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ error: 'Book not found' });

  if (book.status !== 'borrowed') {
    return res.status(400).json({ error: 'Book is not currently borrowed' });
  }

  const borrowedDate = new Date(book.borrowedDate);
  const now = new Date();
  const diffInDays = (now - borrowedDate) / (1000 * 60 * 60 * 24);

  if (diffInDays < 3) {
    return res.status(400).json({ error: 'Book cannot be returned within 3 days of borrowing.' });
  }

  next();
}

module.exports = returnCheckMiddleware;
