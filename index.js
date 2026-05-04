import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";
import roomRoutes from "./routes/roomRoutes.js";
import trainerRoutes from "./routes/trainerRoutes.js";
import branchRoutes from "./routes/branchRoutes.js";
import seatRoutes from "./routes/seatRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
dotenv.config();
connectDB();
const app = express();
app.use(cors({
  origin: ["http://localhost:5173"],
  credentials: true
}));
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/trainers", trainerRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/branches", branchRoutes);
app.use("/api/seats", seatRoutes);
app.get("/", (req, res) => {
  res.send("LibraryHub Backend Running 🚀");
});
app.use((req, res) => {
  res.status(404).json({ message: "Route not found ❌" });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT} 🚀`);
});




