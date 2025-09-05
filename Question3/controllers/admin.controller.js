const { readBooks, writeBooks } = require('../models/book.model');

exports.addBook = (req, res) => {
  const books = readBooks();
  const { title, author, genre, publishedYear } = req.body;

  if (!title || !author || !genre || !publishedYear) {
    return res.status(400).json({ error: 'Missing required book fields' });
  }

  const id = books.length > 0 ? books[books.length - 1].id + 1 : 1;

  const newBook = {
    id,
    title,
    author,
    genre,
    publishedYear,
    status: 'available'
  };

  books.push(newBook);
  writeBooks(books);

  res.status(201).json(newBook);
};

exports.getAllBooks = (req, res) => {
  const books = readBooks();
  res.json(books);
};

exports.updateBook = (req, res) => {
  const books = readBooks();
  const id = parseInt(req.params.id, 10);
  if(isNaN(id)) return res.status(400).json({ error: 'Invalid book ID' });

  const index = books.findIndex(b => b.id === id);
  if(index === -1) return res.status(404).json({ error: 'Book not found' });

  // Only allow updating book info except status, borrowedBy, borrowedDate
  const updatedFields = req.body;
  const allowedFields = ['title', 'author', 'genre', 'publishedYear'];

  allowedFields.forEach(field => {
    if(updatedFields[field] !== undefined) {
      books[index][field] = updatedFields[field];
    }
  });

  writeBooks(books);
  res.json(books[index]);
};

exports.deleteBook = (req, res) => {
  const books = readBooks();
  const id = parseInt(req.params.id, 10);
  if(isNaN(id)) return res.status(400).json({ error: 'Invalid book ID' });

  const index = books.findIndex(b => b.id === id);
  if(index === -1) return res.status(404).json({ error: 'Book not found' });

  books.splice(index, 1);
  writeBooks(books);
  res.json({ message: 'Book deleted' });
};
