import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/job-portal");
    console.log("Connected to MongoDB Atlas / Local");
  } catch (error) {
    console.error("Could not connect to MongoDB", error);
  }
};
