const { readBooks, writeBooks } = require('../models/book.model');
const transactionLogger = require('../middlewares/transactionLogger');

exports.getAvailableBooks = (req, res) => {
  const books = readBooks();
  const availableBooks = books.filter(b => b.status === 'available');
  res.json(availableBooks);
};

exports.borrowBook = (req, res) => {
  const books = readBooks();
  const id = parseInt(req.params.id, 10);
  if(isNaN(id)) return res.status(400).json({ error: 'Invalid book ID' });

  const book = books.find(b => b.id === id);
  if(!book) return res.status(404).json({ error: 'Book not found' });

  if(book.status !== 'available') {
    return res.status(400).json({ error: 'Book is not available for borrowing' });
  }

  const { readerName } = req.body;
  if(!readerName) return res.status(400).json({ error: 'Reader name is required' });

  book.status = 'borrowed';
  book.borrowedBy = readerName;
  book.borrowedDate = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

  writeBooks(books);

  transactionLogger('borrowed', readerName, book.title);

  res.json(book);
};

exports.returnBook = (req, res) => {
  const books = readBooks();
  const id = parseInt(req.params.id, 10);
  if(isNaN(id)) return res.status(400).json({ error: 'Invalid book ID' });

  const book = books.find(b => b.id === id);
  if(!book) return res.status(404).json({ error: 'Book not found' });

  if(book.status !== 'borrowed') {
    return res.status(400).json({ error: 'Book is not borrowed currently' });
  }

  const readerName = book.borrowedBy;

  // Reset book
  book.status = 'available';
  book.borrowedBy = undefined;
  book.borrowedDate = undefined;

  writeBooks(books);

  transactionLogger('returned', readerName, book.title);

  res.json(book);
};
