import express from "express";
import Seat from "../models/Seat.js";
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { branchId, seatNumber } = req.body;

    const seat = await Seat.create({
      branch: branchId,
      seatNumber
    });
    res.status(201).json(seat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/:branchId", async (req, res) => {
  try {
    const seats = await Seat.find({ branch: req.params.branchId });

    res.json(seats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;