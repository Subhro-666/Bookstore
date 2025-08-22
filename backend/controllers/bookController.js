const Book = require('../models/book');
const path = require('path');

exports.getBookPDF = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: 'Book not found' });

    const pdfPath = path.join(__dirname, '..', 'assets', book.pdfPath);
    res.sendFile(pdfPath);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};
