import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema({
  title: String,
  contentHtml: String,
  videoUrl: String,
  order: Number
});

const courseSchema = new mongoose.Schema({
  title: String,
  slug: String,
  description: String,
  price: Number,
  category: String,
  difficulty: String,
  thumbnailUrl: String,
  lessons: [lessonSchema],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Course", courseSchema);
