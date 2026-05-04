import Book from "../models/Book.js";

// 📚 GET ALL BOOKS
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📖 GET SINGLE BOOK
export const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ➕ ADD BOOK (ADMIN)
export const addBook = async (req, res) => {
  try {
    const { title, author, category, image } = req.body;

    const book = await Book.create({
      title,
      author,
      category,
      image,
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✏️ UPDATE BOOK
export const updateBook = async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(updatedBook);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ❌ DELETE BOOK
export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📦 RENT BOOK (STUDENT)
export const rentBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    if (book.isRented) {
      return res.status(400).json({ message: "Book already rented" });
    }

    // mark as rented
    book.isRented = true;
    book.rentedBy = req.user._id; // from protect middleware
    await book.save();

    res.json({
      message: "Book rented successfully",
      book,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};