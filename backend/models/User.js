const mongoose = require("mongoose");

// Define the structure (schema) of user document
const userSchema = new mongoose.Schema(
  {
    firstname: {
      type: String,
      required: true,
      trim: true,
    },
    lastname: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true, // prevent duplicate emails
      trim: true,
      lowercase: true,
    },
    mobile: {
      type: String,
      required: true,
      unique: true, // one mobile per user
    },
    password: {
      type: String,
      required: true,
    },
    profile: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true, // auto adds createdAt & updatedAt
  }
);

// Create a Model from the schema
const User = mongoose.model("User", userSchema);

// Export so we can use it in routes
module.exports = User;
