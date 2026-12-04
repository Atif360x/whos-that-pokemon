const User = require("../model/user.model");
const crypto = require("node:crypto");
const jwt = require("jsonwebtoken");
const config = require("../config/config");

const hashEmail = (email) =>
  crypto
    .createHmac("sha256", config.EMAIL_HASH_SECRET) 
    .update(email.trim().toLowerCase())
    .digest("hex");

const registerUser = async (req, res) => {
  try {
    const { username, email } = req.body ?? {};
    if (!username || !email) {
      return res.status(400).json({ message: "Username and email are required" });
    }

    const hashedEmail = hashEmail(email);

    if (await User.findOne({ email: hashedEmail })) {
      return res.status(409).json({ message: "User already exists" });
    }

    await User.create({ username, email: hashedEmail });
    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    // unique index race condition
    if (error.code === 11000) {
      return res.status(409).json({ message: "User already exists" });
    }
    console.error("registerUser:", error);
    res.status(500).json({ message: "Error registering user" });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email } = req.body ?? {};
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email: hashEmail(email) });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    

    const token = jwt.sign({ id: user._id }, config.JWT_SECRET, {
      expiresIn: "1h",
      algorithm: "HS256",
    });
    res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    console.error("loginUser:", error);
    res.status(500).json({ message: "Error logging in" });
  }
};


const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-email");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User found", user });
  } catch (error) {
    console.error("getUser:", error);
    res.status(500).json({ message: "Error fetching user" });
  }
};

module.exports = { registerUser, loginUser, getUser };