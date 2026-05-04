import express from "express";
import Seat from "../models/Seat.js";
import Booking from "../models/Booking.js";

const router = express.Router();

// Book Seat
router.post("/book", async (req, res) => {
  try {
    const { userId, branchId, seatId } = req.body;

    // Check if seat already booked
    const seat = await Seat.findById(seatId);

    if (!seat) {
      return res.status(404).json({ message: "Seat not found" });
    }

    if (seat.isBooked) {
      return res.status(400).json({ message: "Seat already booked" });
    }

    // Create booking
    const booking = await Booking.create({
      user: userId,
      branch: branchId,
      seat: seatId
    });

    // Update seat status
    seat.isBooked = true;
    await seat.save();

    res.status(201).json({
      message: "Seat booked successfully",
      booking
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;