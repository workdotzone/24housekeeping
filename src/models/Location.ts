import mongoose from "mongoose";

const LocationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    heading: { type: String, default: "Best Housekeeping & Deep Cleaning Services" },
    shortDescription: {
      type: String,
      default: "Professional home deep cleaning and corporate housekeeping in your area.",
    },
    detailedContent: {
      type: String,
      default: "We provide 100% eco-friendly, mechanized deep cleaning services.",
    },
    metaTitle: { type: String },
    metaDescription: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Location || mongoose.model("Location", LocationSchema);