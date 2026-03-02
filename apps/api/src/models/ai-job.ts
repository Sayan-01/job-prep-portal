import mongoose, { Schema, Types } from "mongoose";

export interface IAIJob {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  feature: "resume-match" | "interview-gen" | "ats-enhance";
  status: "pending" | "completed" | "failed";
  model: string;
  inputTokens?: number;
  outputTokens?: number;
  totalTokens?: number;
  durationMs?: number;
  error?: string;
  createdAt: Date;
}

const AIJobSchema: Schema = new Schema<IAIJob>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    feature: { type: String, enum: ["resume-match", "interview-gen", "ats-enhance"], required: true },
    status: { type: String, enum: ["pending", "completed", "failed"], default: "pending" },
    model: { type: String, default: "gemini-2.0-flash" },
    inputTokens: { type: Number },
    outputTokens: { type: Number },
    totalTokens: { type: Number },
    durationMs: { type: Number },
    error: { type: String },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

const AIJob = mongoose.models?.AIJob || mongoose.model<IAIJob>("AIJob", AIJobSchema);
export default AIJob;
