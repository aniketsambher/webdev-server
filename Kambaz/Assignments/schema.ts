import mongoose from "mongoose";
// Dates stay YYYY-MM-DD strings so the editor's date inputs can show them
const assignmentSchema = new mongoose.Schema(
  {
    _id: String,
    title: String,
    course: String,
    description: String,
    points: Number,
    due: String,
    available: String,
    until: String,
  },
  { collection: "assignments" },
);
export default assignmentSchema;
