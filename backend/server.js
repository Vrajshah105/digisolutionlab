const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const app = express();

// Security
app.use(helmet());
app.use(cors());
app.use(express.json());

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
}));

// Test route
app.get("/", (req, res) => {
  res.send("API Running Successfully 🚀");
});

// Connect DB (we'll configure next)
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const Contact = require("./models/Contact");

app.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields required" });
    }

    const newContact = new Contact({ name, email, message });
    await newContact.save();

    res.json({ message: "Message saved successfully" });
    if (!email.includes("@")) {
  return res.status(400).json({ message: "Invalid email" });
}

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});