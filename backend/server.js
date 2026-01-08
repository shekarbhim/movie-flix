const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

// import routes
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// DB connection
connectDB();

// use routes with /api prefix
app.use("/api", authRoutes);

app.get("/", (req, res) => {
  res.send("Backend connected & APIs working");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
