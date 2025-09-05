const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../db.json');

function readTickets() {
  if (!fs.existsSync(DB_PATH)) return [];
  const data = fs.readFileSync(DB_PATH, 'utf8') || '[]';
  try {
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

function writeTickets(tickets) {
  fs.writeFileSync(DB_PATH, JSON.stringify(tickets, null, 2));
}

module.exports = { readTickets, writeTickets };
