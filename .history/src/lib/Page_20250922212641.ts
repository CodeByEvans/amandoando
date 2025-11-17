import mongoose, { Schema } from "mongoose";
import { Page } from "../types/page";

const pageSchema = new Schema<Page>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        ret.id = doc._id.toString();
        // @ts-ignore
        delete ret._id;
        // @ts-ignore
        delete ret.__v;
      },
    },
  }
);

export default mongoose.models.Page || mongoose.model<Page>("Page", pageSchema);
