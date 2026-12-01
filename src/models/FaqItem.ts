import mongoose, { Schema, Document, Model } from "mongoose";

export type FaqScope = "global" | "home" | "service" | "location";

export interface IFaqItem extends Document {
  question: string;
  answer: string;
  scope: FaqScope;
  targetSlug: string; // "all" for general/main, or exact slug like "home-deep-cleaning" / "thane"
  category: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const FaqItemSchema = new Schema<IFaqItem>(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
    scope: {
      type: String,
      enum: ["global", "home", "service", "location"],
      required: true,
      default: "global",
    },
    targetSlug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      default: "all",
    },
    category: {
      type: String,
      default: "General",
      trim: true,
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

FaqItemSchema.index({ scope: 1, targetSlug: 1, order: 1 });

const FaqItem: Model<IFaqItem> =
  mongoose.models.FaqItem || mongoose.model<IFaqItem>("FaqItem", FaqItemSchema);

export default FaqItem;