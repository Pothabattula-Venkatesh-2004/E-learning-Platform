import express from "express";
import Course from "../models/Course.js";
import { protect } from "../middleware/auth.js";
import { adminOnly } from "../middleware/role.js";

const router = express.Router();

// GET all courses
router.get("/", async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

// GET course by ID
router.get("/:id", async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });
  res.json(course);
});

// Admin: create course
router.post("/", protect, adminOnly, async (req, res) => {
  const course = await Course.create(req.body);
  res.json(course);
});

// Admin: update course
router.put("/:id", protect, adminOnly, async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(course);
});

// Admin: delete course
router.delete("/:id", protect, adminOnly, async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;
