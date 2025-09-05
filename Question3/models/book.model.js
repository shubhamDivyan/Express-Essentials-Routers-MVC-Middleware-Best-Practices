const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../db.json');

function readBooks() {
  if (!fs.existsSync(DB_PATH)) return [];
  const data = fs.readFileSync(DB_PATH, 'utf-8') || '[]';
  try {
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

function writeBooks(books) {
  fs.writeFileSync(DB_PATH, JSON.stringify(books, null, 2));
}

module.exports = { readBooks, writeBooks };
