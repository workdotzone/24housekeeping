import mongoose, { Schema, Document, Model } from "mongoose";

export interface IServiceItem extends Document {
  slug: string;
  title: string;
  category: string;
  price: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceItemSchema = new Schema<IServiceItem>(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, default: "Residential", trim: true },
    price: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    image: { type: String, default: "/service1.png", trim: true },
    imageAlt: { type: String, default: "24 Housekeeping cleaning service", trim: true },
    highlights: { type: [String], default: [] },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const ServiceItem: Model<IServiceItem> =
  mongoose.models.ServiceItem ||
  mongoose.model<IServiceItem>("ServiceItem", ServiceItemSchema);

export default ServiceItem;