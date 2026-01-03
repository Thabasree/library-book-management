const express = require("express");
const Book = require("../models/Book");
const router = express.Router();

// CREATE – Add minimum 7 books (Step 1)
router.post("/add", async (req, res) => {
  if (!Array.isArray(req.body) || req.body.length < 7) {
    return res.status(400).json({ message: "Add at least 7 books" });
  }
  try {
    const books = await Book.insertMany(req.body);
    res.status(201).json(books);
  } catch (err) {
    res.status(400).json({ message: "Invalid data or schema violation", error: err.message });
  }
});

// READ – All books (Step 2)
router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch {
    res.status(500).json({ message: "Error fetching books" });
  }
});

// READ – By category (Step 3)
router.get("/category/:category", async (req, res) => {
  try {
    const books = await Book.find({ category: req.params.category });
    res.json(books);
  } catch {
    res.status(500).json({ message: "Error fetching books by category" });
  }
});

// READ – Published after 2015 (Step 4)
router.get("/after/2015", async (req, res) => {
  try {
    const books = await Book.find({ publishedYear: { $gt: 2015 } });
    res.json(books);
  } catch {
    res.status(500).json({ message: "Error fetching recent books" });
  }
});

// UPDATE – Change available copies (Step 5)
router.put("/copies/:id", async (req, res) => {
  try {
    const { availableCopies } = req.body;

    if (availableCopies === undefined || availableCopies < 0) {
      return res.status(400).json({ message: "Available copies cannot be negative" });
    }

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { availableCopies },
      { new: true, runValidators: true }
    );

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(book);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE – Change category (Step 6)
router.put("/category/:id", async (req, res) => {
  try {
    const { category } = req.body;
    if (!category) {
      return res.status(400).json({ message: "Category is required" });
    }

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { category },
      { new: true, runValidators: true }
    );

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(book);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE – Only if copies = 0 (Step 7)
router.delete("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    if (book.availableCopies !== 0) {
      return res.status(400).json({ message: "Cannot delete, copies available" });
    }

    await book.deleteOne();
    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting book", error: err.message });
  }
});

module.exports = router;