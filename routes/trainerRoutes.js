import express from "express";
import {
  addTrainer,
  getTrainers,
  getTrainerById,
  updateTrainer,
  deleteTrainer,
  // bookTrainer,
} from "../controllers/trainerController.js";
import { bookTrainer } from "../controllers/bookingController.js";
import { protect } from "../middleware/authMiddleware.js"; 

const router = express.Router();

// 📥 GET ALL TRAINERS (PUBLIC)
router.get("/", getTrainers);

// 🔍 GET SINGLE TRAINER
router.get("/:id", getTrainerById);

// ➕ ADD TRAINER (ADMIN)
router.post("/", protect, addTrainer);

// ✏️ UPDATE TRAINER (ADMIN)
router.put("/:id", protect, updateTrainer);

// ❌ DELETE TRAINER (ADMIN)
router.delete("/:id", protect, deleteTrainer);

// 📚 BOOK TRAINER (STUDENT)
router.post("/book/:id", protect, bookTrainer);

export default router;