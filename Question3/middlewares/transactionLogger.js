function transactionLogger(action, readerName, bookTitle) {
  const now = new Date().toISOString().replace('T', ' ').split('.')[0];
  console.log(`[${now}] ${readerName} ${action} "${bookTitle}"`);
}

module.exports = transactionLogger;
