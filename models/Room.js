import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    // 🏢 Room Info
    roomNumber: {
      type: String,
      required: true,
      unique: true,
    },

    roomName: {
      type: String,
    },

    // 🪑 Seats
    totalSeats: {
      type: Number,
      required: true,
    },

    availableSeats: {
      type: Number,
      required: true,
    },

    // 🧘 Room Type
    type: {
      type: String,
      enum: ["silent", "group", "premium"],
      default: "silent",
    },

    // 💰 Price per seat
    pricePerSeat: {
      type: Number,
      required: true,
    },

    // 🕒 Timing
    openTime: {
      type: String, // e.g. "08:00 AM"
    },

    closeTime: {
      type: String, // e.g. "10:00 PM"
    },

    // 🏫 Branch (for multi-branch future)
    branch: {
      type: String,
    },

    // 🖼️ Image
    image: {
      type: String,
      default: "https://via.placeholder.com/150",
    },

    // ✅ Status
    isAvailable: {
      type: Boolean,
      default: true,
    },

    // 👤 Admin reference
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Room", roomSchema);