const mongoose = require("mongoose");

// This function will connect our backend to MongoDB
const connectDB = async () => {
  try {
    // process.env.MONGO_URI reads the value from .env file
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1); // Stop backend if DB fails (important)
  }
};

module.exports = connectDB;
