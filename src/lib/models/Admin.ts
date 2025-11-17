import mongoose, { Document, Model } from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

interface IAdmin extends Document {
  username: string;
  email: string;
  password: string;
  role: "admin" | "super-admin";
  isActive: boolean;
  createdAt: Date;
  lastLogin?: Date;

  comparePassword(candidatePassword: string): Promise<boolean>;
}

interface IAdminModel extends Model<IAdmin> {
  verifyAdminToken(token: string): Promise<IAdmin>;
}

const AdminSchema = new mongoose.Schema<IAdmin, IAdminModel>({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 50,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: { type: String, required: true, minlength: 6 },
  role: { type: String, enum: ["admin", "super-admin"], default: "admin" },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  lastLogin: { type: Date },
});

// Hash password
AdminSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password
AdminSchema.methods.comparePassword = async function (
  candidatePassword: string
) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Static method
AdminSchema.statics.verifyAdminToken = async function (token: string) {
  const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
  const admin = await this.findById(decoded.id);
  if (!admin) throw new Error("Admin not found");
  return admin;
};

export default (mongoose.models.Admin as IAdminModel) ||
  mongoose.model<IAdmin, IAdminModel>("Admin", AdminSchema);
