import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITestimonialItem extends Document {
  name: string;
  location: string;
  service: string;
  quote: string;
  rating: number;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TestimonialItemSchema = new Schema<ITestimonialItem>(
  {
    name: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    service: { type: String, required: true, trim: true },
    quote: { type: String, required: true, trim: true },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const TestimonialItem: Model<ITestimonialItem> =
  (mongoose.models?.TestimonialItem as Model<ITestimonialItem>) ||
  mongoose.model<ITestimonialItem>("TestimonialItem", TestimonialItemSchema);

export default TestimonialItem;