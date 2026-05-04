import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    // 👤 User who booked
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // 📦 Booking Type (important 🔥)
    type: {
      type: String,
      enum: ["book", "room", "trainer"],
      required: true,
    },

    // 🔗 Reference IDs
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
    },

    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
    },

    trainer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Trainer",
    },

    // 🪑 Seat number (for room booking)
    seatNumber: {
      type: Number,
    },

    // 📅 Booking Date
    bookingDate: {
      type: Date,
      default: Date.now,
    },

    // ⏳ For future (time slot booking)
    startTime: {
      type: String,
    },

    endTime: {
      type: String,
    },

    // 💰 Payment
    amount: {
      type: Number,
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "completed", "failed"],
      default: "pending",
    },

    // 📌 Booking Status
    status: {
      type: String,
      enum: ["active", "cancelled", "completed"],
      default: "active",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Booking", bookingSchema);