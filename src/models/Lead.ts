import mongoose, { Schema, Document, Model } from "mongoose";

export type LeadStatus =
  | "new"
  | "contacted"
  | "quoted"
  | "booked"
  | "completed"
  | "cancelled";

export interface ILead extends Document {
  name: string;
  phone: string;
  email?: string;
  service: string;
  city: string;
  propertySize?: string;
  preferredDate?: string;
  notes?: string;
  source?: string;
  status: LeadStatus;
  adminNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILead>(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    service: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    propertySize: { type: String, trim: true },
    preferredDate: { type: String, trim: true },
    notes: { type: String, trim: true },
    source: { type: String, default: "Website Form", trim: true },
    status: {
      type: String,
      enum: ["new", "contacted", "quoted", "booked", "completed", "cancelled"],
      default: "new",
    },
    adminNotes: { type: String, trim: true },
  },
  { timestamps: true }
);

const Lead: Model<ILead> =
  mongoose.models.Lead || mongoose.model<ILead>("Lead", LeadSchema);

export default Lead;