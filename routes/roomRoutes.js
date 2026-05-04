import express from "express";
import {
  addRoom,
  getRooms,
  getRoomById,
  updateRoom,
  deleteRoom,
  bookSeat,
} from "../controllers/roomController.js";

import { protect } from "../middleware/authMiddleware.js"; 

const router = express.Router();

// 📥 GET ALL ROOMS
router.get("/", getRooms);

// 🔍 GET SINGLE ROOM
router.get("/:id", getRoomById);

// ➕ ADD ROOM (ADMIN)
router.post("/", protect, addRoom);

// ✏️ UPDATE ROOM (ADMIN)
router.put("/:id", protect, updateRoom);

// ❌ DELETE ROOM (ADMIN)
router.delete("/:id", protect, deleteRoom);

// 🪑 BOOK SEAT (STUDENT)
router.post("/book/:id", protect, bookSeat);

export default router;