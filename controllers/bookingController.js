import Booking from "../models/Booking.js";
import Book from "../models/Book.js";
import Room from "../models/Room.js";
import Trainer from "../models/Trainer.js";

// 🪑 BOOK ROOM
export const bookRoom = async (req, res) => {
  try {
    const { roomId } = req.body;

    const room = await Room.findById(roomId);

    if (!room || room.availableSeats <= 0) {
      return res.status(400).json({ message: "No seats available ❌" });
    }

    room.availableSeats -= 1;
    if (room.availableSeats === 0) room.isAvailable = false;

    await room.save();

    const booking = await Booking.create({
      user: req.user,
      room: room._id,
      type: "room",
      amount: room.pricePerSeat,
    });

    res.status(201).json({ message: "Room booked ✅", booking });

  } catch {
    res.status(500).json({ message: "Error booking room ❌" });
  }
};

// 📚 BOOK TRAINER


// 💳 PAYMENT
export const makePayment = async (req, res) => {
  try {
    const { bookingId } = req.body;

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found ❌" });
    }

    booking.paymentStatus = "completed";
    booking.status = "completed";

    await booking.save();

    res.json({ message: "Payment successful ✅", booking });

  } catch {
    res.status(500).json({ message: "Payment error ❌" });
  }
};

// 📥 USER BOOKINGS
export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user })
      .populate("book")
      .populate("room")
      .populate("trainer");

    res.json(bookings);

  } catch {
    res.status(500).json({ message: "Error ❌" });
  }
};

// 📥 ADMIN BOOKINGS
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("book")
      .populate("room")
      .populate("trainer");

    res.json(bookings);

  } catch {
    res.status(500).json({ message: "Error ❌" });
  }
};

// ❌ CANCEL BOOKING
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found ❌" });
    }

    booking.status = "cancelled";

    await booking.save();

    res.json({ message: "Booking cancelled ❌", booking });

  } catch {
    res.status(500).json({ message: "Error ❌" });
  }
};
export const bookTrainer = async (req, res) => {
  try {
    const { trainerId } = req.body;

    const trainer = await Trainer.findById(trainerId);

    if (!trainer || !trainer.isAvailable) {
      return res.status(400).json({ message: "Trainer not available ❌" });
    }

    const booking = await Booking.create({
      user: req.user,
      trainer: trainer._id,
      type: "trainer",
      amount: trainer.price,
    });

    res.status(201).json({ message: "Trainer booked ✅", booking });

  } catch {
    res.status(500).json({ message: "Error ❌" });
  }
};