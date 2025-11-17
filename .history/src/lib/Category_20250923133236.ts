import mongoose, { type Document, Schema } from "mongoose";
import { Category } from "../types/category";

const CategorySchema = new Schema<Category>(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      trim: true,
      unique: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    tags: [
      {
        type: Schema.Types.ObjectId,
        ref: "Tag",
      },
    ],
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

import mongoose, { type Document, Schema } from "mongoose";
import { Category } from "../types/category";

const CategorySchema = new Schema<Category>(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      trim: true,
      unique: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    tags: [
      {
        type: Schema.Types.ObjectId,
        ref: "Tag",
      },
    ],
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

const CategoryModel =
  mongoose.models.Category ||
  mongoose.model<Category>("Category", CategorySchema);

export default CategoryModel;
