import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    subject: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },

    totalCopies: { type: Number, default: 1 },
    availableCopies: { type: Number, default: 1 },

    image: {
      type: String,
      default: "https://via.placeholder.com/150",
    },

    rating: { type: Number, default: 0 },
    isAvailable: { type: Boolean, default: true },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Book", bookSchema);