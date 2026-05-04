import mongoose from "mongoose";

const trainerSchema = new mongoose.Schema(
  {
    // 👨‍🏫 Basic Info
    name: {
      type: String,
      required: true,
      trim: true,
    },

    subject: {
      type: String,
      required: true, // Math, Physics, Programming etc.
    },

    experience: {
      type: Number, // in years
      default: 0,
    },

    // ⭐ Rating
    rating: {
      type: Number,
      default: 0,
    },

    // 💰 Price per session
    price: {
      type: Number,
      required: true,
    },

    // 📞 Contact (optional)
    phone: {
      type: String,
    },

    email: {
      type: String,
    },

    // 🕒 Availability
    availability: {
      type: String, // e.g. "10AM - 5PM"
    },

    // 🏫 Branch (for multi-location future)
    branch: {
      type: String,
    },

    // 🖼️ Profile Image
    image: {
      type: String,
      default: "https://randomuser.me/api/portraits/men/1.jpg",
    },

    // 📄 Description / Bio
    bio: {
      type: String,
    },

    // ✅ Status
    isAvailable: {
      type: Boolean,
      default: true,
    },

    // 👤 Added by Admin
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Trainer", trainerSchema);