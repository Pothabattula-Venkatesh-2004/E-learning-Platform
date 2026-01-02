const router = require("express").Router();
const Course = require("../models/Course");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

// CREATE course
router.post("/", auth, admin, async (req, res) => {
  const course = await Course.create(req.body);
  res.json(course);
});

// UPDATE course
router.put("/:id", auth, admin, async (req, res) => {
  const course = await Course.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(course);
});

// DELETE course
router.delete("/:id", auth, admin, async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ message: "Course deleted" });
});

module.exports = router;
