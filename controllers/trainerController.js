import Trainer from "../models/Trainer.js";


// ================= GET ALL TRAINERS =================
export const getTrainers = async (req, res) => {
  try {
    const trainers = await Trainer.find();
    res.json(trainers);
  } catch {
    res.status(500).json({ message: "Error fetching trainers ❌" });
  }
};



// ================= GET SINGLE TRAINER =================
export const getTrainerById = async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id);

    if (!trainer) {
      return res.status(404).json({ message: "Trainer not found ❌" });
    }

    res.json(trainer);
  } catch {
    res.status(500).json({ message: "Error fetching trainer ❌" });
  }
};



// ================= ADD TRAINER (ADMIN) =================
export const addTrainer = async (req, res) => {
  try {
    const {
      name,
      subject,
      experience,
      price,
      availability,
      image,
    } = req.body;

    if (!name || !subject || !price) {
      return res.status(400).json({ message: "Required fields missing ❌" });
    }

    const trainer = await Trainer.create({
      name,
      subject,
      experience,
      price,
      availability,
      image,
      createdBy: req.user,
    });

    res.status(201).json(trainer);
  } catch {
    res.status(500).json({ message: "Error adding trainer ❌" });
  }
};



// ================= UPDATE TRAINER (ADMIN) =================
export const updateTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id);

    if (!trainer) {
      return res.status(404).json({ message: "Trainer not found ❌" });
    }

    const updatedTrainer = await Trainer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedTrainer);
  } catch {
    res.status(500).json({ message: "Error updating trainer ❌" });
  }
};



// ================= DELETE TRAINER (ADMIN) =================
export const deleteTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id);

    if (!trainer) {
      return res.status(404).json({ message: "Trainer not found ❌" });
    }

    await trainer.deleteOne();

    res.json({ message: "Trainer deleted successfully ✅" });
  } catch {
    res.status(500).json({ message: "Error deleting trainer ❌" });
  }
};



// ================= HIRE TRAINER (STUDENT) =================
export const hireTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id);

    if (!trainer) {
      return res.status(404).json({ message: "Trainer not found ❌" });
    }

    if (!trainer.isAvailable) {
      return res.status(400).json({ message: "Trainer not available ❌" });
    }

    // 🔥 (Optional logic - future booking integration)
    // trainer.isAvailable = false;

    await trainer.save();

    res.json({
      message: "Trainer hired successfully ✅",
      trainer,
    });

  } catch {
    res.status(500).json({ message: "Error hiring trainer ❌" });
  }
};