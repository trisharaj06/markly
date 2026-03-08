import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    if (!process.env.MONGO_URL) {
      throw new Error("MONGO_URL not found!");
    }

    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB Connected");
  } catch (error: any) {
    console.error("MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};


