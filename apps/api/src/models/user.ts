import mongoose, { Schema, Types } from "mongoose";

export interface IUser {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  tier: "free" | "pro";
  stripeCustomerId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, select: false },
    tier: { type: String, enum: ["free", "pro"], default: "free" },
    stripeCustomerId: { type: String },
  },
  { timestamps: true },
);

const User = mongoose.models?.User || mongoose.model<IUser>("User", UserSchema);
export default User;
