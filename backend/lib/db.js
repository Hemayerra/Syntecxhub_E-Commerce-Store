import mongoose from "mongoose";

export const connectDB = async () => {
  try {

    console.log("MONGO_URI =", process.env.MONGO_URI); // 👈 test line

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected ✅");

  } catch (error) {
    console.log("Error connecting to MONGODB ❌", error.message);
    process.exit(1);
  }
};