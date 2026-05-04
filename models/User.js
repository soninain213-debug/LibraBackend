import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // 👤 Basic Info
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    // 🔐 Role (Student / Admin)
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    // 📞 Optional Info
    phone: {
      type: String,
    },

    // 🏫 For future (branches / library)
    branch: {
      type: String,
    },

    // 📚 Bookings relation (optional use)
    bookings: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Booking",
      },
    ],

    // ✅ Account status
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

export default mongoose.model("User", userSchema);