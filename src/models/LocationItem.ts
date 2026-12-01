import mongoose, { Schema, Document, Model } from "mongoose";

export interface ILocationItem extends Document {
  slug: string;
  name: string;
  region: string;
  responseTime: string;
  heroSummary: string;
  localInsight: string;
  nearbyLocalities: string[];
  metaTitle: string;
  metaDescription: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const LocationItemSchema = new Schema<ILocationItem>(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    name: { type: String, required: true, trim: true },
    region: { type: String, default: "Mumbai MMR", trim: true },
    responseTime: { type: String, default: "Same-Day Dispatch", trim: true },
    heroSummary: { type: String, required: true, trim: true },
    localInsight: { type: String, required: true, trim: true },
    nearbyLocalities: { type: [String], default: [] },
    metaTitle: { type: String, trim: true },
    metaDescription: { type: String, trim: true },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const LocationItem: Model<ILocationItem> =
  (mongoose.models?.LocationItem as Model<ILocationItem>) ||
  mongoose.model<ILocationItem>("LocationItem", LocationItemSchema);

export default LocationItem;