const express = require('express');
const mongoose = require('mongoose');
const Book = require('../models/Book');

const router = express.Router();

function requireDatabase(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ success: false, message: 'Database is not connected. Start MongoDB and try again.' });
  }
  next();
}

function parsePagination(query) {
  const page = Math.max(Number.parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(Number.parseInt(query.limit, 10) || 8, 1), 50);
  return { page, limit, skip: (page - 1) * limit };
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

router.use(requireDatabase);

router.get('/', async (req, res, next) => {
  try {
    const { page, limit, skip } = parsePagination(req.query);
    const filters = {};

    if (req.query.author) filters.author = { $regex: escapeRegex(req.query.author.trim()), $options: 'i' };
    if (req.query.genre) filters.genre = { $regex: escapeRegex(req.query.genre.trim()), $options: 'i' };
    if (req.query.search) {
      const search = escapeRegex(req.query.search.trim());
      filters.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
        { genre: { $regex: search, $options: 'i' } }
      ];
    }

    const [books, total] = await Promise.all([
      Book.find(filters).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Book.countDocuments(filters)
    ]);

    res.status(200).json({
      success: true,
      data: books,
      pagination: { page, limit, total, pages: Math.max(Math.ceil(total / limit), 1), hasNextPage: skip + books.length < total, hasPreviousPage: page > 1 }
    });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'The supplied book ID is invalid.' });
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found.' });
    res.status(200).json({ success: true, data: book });
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json({ success: true, message: 'Book created successfully.', data: book });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'The supplied book ID is invalid.' });
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!book) return res.status(404).json({ success: false, message: 'Book not found.' });
    res.status(200).json({ success: true, message: 'Book updated successfully.', data: book });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'The supplied book ID is invalid.' });
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found.' });
    res.status(200).json({ success: true, message: 'Book deleted successfully.', data: book });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
