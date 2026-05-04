import Room from "../models/Room.js";


// ================= GET ALL ROOMS =================
export const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find();
    res.json(rooms);
  } catch {
    res.status(500).json({ message: "Error fetching rooms ❌" });
  }
};



// ================= GET SINGLE ROOM =================
export const getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ message: "Room not found ❌" });
    }

    res.json(room);
  } catch {
    res.status(500).json({ message: "Error fetching room ❌" });
  }
};



// ================= ADD ROOM (ADMIN) =================
export const addRoom = async (req, res) => {
  try {
    const {
      roomNumber,
      roomName,
      totalSeats,
      pricePerSeat,
      type,
      image,
    } = req.body;

    if (!roomNumber || !totalSeats || !pricePerSeat) {
      return res.status(400).json({ message: "Required fields missing ❌" });
    }

    const roomExists = await Room.findOne({ roomNumber });

    if (roomExists) {
      return res.status(400).json({ message: "Room already exists ❌" });
    }

    const room = await Room.create({
      roomNumber,
      roomName,
      totalSeats,
      availableSeats: totalSeats,
      pricePerSeat,
      type,
      image,
      createdBy: req.user,
    });

    res.status(201).json(room);
  } catch {
    res.status(500).json({ message: "Error adding room ❌" });
  }
};



// ================= UPDATE ROOM (ADMIN) =================
export const updateRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ message: "Room not found ❌" });
    }

    const updatedRoom = await Room.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedRoom);
  } catch {
    res.status(500).json({ message: "Error updating room ❌" });
  }
};



// ================= DELETE ROOM (ADMIN) =================
export const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ message: "Room not found ❌" });
    }

    await room.deleteOne();

    res.json({ message: "Room deleted successfully ✅" });
  } catch {
    res.status(500).json({ message: "Error deleting room ❌" });
  }
};



// ================= BOOK SEAT (STUDENT) =================
export const bookSeat = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ message: "Room not found ❌" });
    }

    if (room.availableSeats <= 0) {
      return res.status(400).json({ message: "No seats available ❌" });
    }

    // 🔥 reduce seat
    room.availableSeats -= 1;

    if (room.availableSeats === 0) {
      room.isAvailable = false;
    }

    await room.save();

    res.json({
      message: "Seat booked successfully ✅",
      room,
    });

  } catch {
    res.status(500).json({ message: "Error booking seat ❌" });
  }
};