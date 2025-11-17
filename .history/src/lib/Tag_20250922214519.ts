// src/lib/Tag.ts
import mongoose, { Schema } from "mongoose";
import { Tag } from "../types/tags";

const TagSchema = new Schema<Tag>(
  {
    name: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    categorySlug: { type: String, required: false, trim: true },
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

export default mongoose.models.Tag || mongoose.model<Tag>("Tag", TagSchema);
