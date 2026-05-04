import express from "express";
import {
  getBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook,
  rentBook,
} from "../controllers/bookController.js";

import { protect } from "../middleware/authMiddleware.js"; 

const router = express.Router();

// ================= PUBLIC ROUTES =================

// 📚 Get all books
router.get("/", getBooks);

// 📦 Rent book (Student) ⚠️ put before :id
router.post("/rent/:id", protect, rentBook);

// 📖 Get single book
router.get("/:id", getBookById);

// ================= PROTECTED ROUTES =================

// ➕ Add book (Admin)
router.post("/", protect, addBook);

// ✏️ Update book (Admin)
router.put("/:id", protect, updateBook);

// ❌ Delete book (Admin)
router.delete("/:id", protect, deleteBook);

export default router;