import express from "express";
import Enrollment from "../models/Enrollment.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Enroll user
router.post("/", protect, async (req, res) => {
  const { courseId } = req.body;
  const existing = await Enrollment.findOne({ userId: req.user._id, courseId });
  if (existing) return res.status(400).json({ message: "Already enrolled" });

  const enrollment = await Enrollment.create({ userId: req.user._id, courseId });
  res.json(enrollment);
});

// Get user enrollments
router.get("/me", protect, async (req, res) => {
  const enrollments = await Enrollment.find({ userId: req.user._id }).populate("courseId");
  res.json(enrollments);
});

// Update progress
router.put("/:id/progress", protect, async (req, res) => {
  const enrollment = await Enrollment.findById(req.params.id);
  if (!enrollment) return res.status(404).json({ message: "Enrollment not found" });

  enrollment.progress = { ...enrollment.progress, ...req.body.progress };
  await enrollment.save();
  res.json(enrollment);
});

export default router;
