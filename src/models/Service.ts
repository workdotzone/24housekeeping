import mongoose from "mongoose";

const FaqItemSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const ServiceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    shortDescription: { type: String, required: true, trim: true },
    fullContent: { type: String, required: true },
    image: { type: String, required: true },
    imageAlt: { type: String, trim: true },
    metaTitle: { type: String, trim: true },
    metaDescription: { type: String, trim: true },
    h1: { type: String, trim: true },
    quickAnswer: { type: String, trim: true },
    keywords: { type: [String], default: undefined },
    faqs: { type: [FaqItemSchema], default: undefined },
    order: { type: Number, default: 100, index: true },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

if (mongoose.models.Service && !mongoose.models.Service.schema.path("quickAnswer")) {
  delete mongoose.models.Service;
}

export default mongoose.models.Service || mongoose.model("Service", ServiceSchema);