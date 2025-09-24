import mongoose from "mongoose";

const ScholarshipSchema = new mongoose.Schema({
  title: { type: String, required: true },
  provider: String,
  country: String,
  level: String,
  fieldOfStudy: [String],
  deadline: Date,
  eligibility: String,
  link: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model("Scholarship", ScholarshipSchema);
