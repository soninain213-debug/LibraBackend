import express from "express";
import Branch from "../models/Branch.js";

const router = express.Router();

// Add Branch
router.post("/", async (req, res) => {
  try {
    const { name, location } = req.body;

    const branch = await Branch.create({ name, location });

    res.status(201).json(branch);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get All Branches
router.get("/", async (req, res) => {
  try {
    const branches = await Branch.find();
    res.json(branches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;