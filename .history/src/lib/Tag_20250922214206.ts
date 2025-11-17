// src/lib/Tag.ts
import mongoose, { Schema } from "mongoose";

export interface Tag {
  name: string;
}

const TagSchema = new Schema<Tag>(
  {
    name: { type: String, required: true, trim: true },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        ret.id = doc._id.toString();
        delete ret._id;
        delete ret.__v;
      },
    },
  }
);

export default mongoose.models.Tag || mongoose.model<Tag>("Tag", TagSchema);
