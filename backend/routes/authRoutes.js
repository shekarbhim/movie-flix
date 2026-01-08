const express = require("express");
const User = require("../models/User");
const upload = require("../middleware/upload");

const router = express.Router();

router.post("/register", upload.single("profile"), async (req, res) => {
  try {
    const { firstname, lastname, email, mobile, password, confirmpassword } =
      req.body;

    // Basic validation (backend side)
    if (
      !firstname ||
      !lastname ||
      !email ||
      !mobile ||
      !password ||
      !confirmpassword
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== confirmpassword) {
      return res
        .status(400)
        .json({ message: "Password and Confirm Password do not match" });
    }

    // Check if user already exists by email
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ message: "Email is already registered" });
    }

    // Check if mobile already exists
    const existingMobile = await User.findOne({ mobile });
    if (existingMobile) {
      return res.status(400).json({ message: "Mobile number already in use" });
    }

    // Create user object with file if uploaded
    const newUser = new User({
      firstname,
      lastname,
      email,
      mobile,
      password,
      profile: req.file ? req.file.filename : "",
    });

    // Save to DB
    await newUser.save();

    // Send success response
    return res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({ message: "Server error. Try again later." });
  }
});

// POST /login - User login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if values exist
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    // Check if user exists
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // Compare password
    if (user.password !== password) {
      return res.status(401).json({ message: "Incorrect password" });
    }

    // Success response
    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        fullname: `${user.firstname} ${user.lastname}`,
        email: user.email,
        profile: user.profile
          ? `http://localhost:5000/uploads/${user.profile}`
          : null,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

module.exports = router;
