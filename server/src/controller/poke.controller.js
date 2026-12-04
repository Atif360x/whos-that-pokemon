const user = require("../models/user.model");
const crypto = require("node:crypto");
const jwt = require("jsonwebtoken");
const config = require("../config/config");

const registerUser = async (req, res) => {
  try {
    const { username, email } = req.body;
    const existingUser = await user.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    const HashedEmail = crypto.createHash("sha256").update(email).digest("hex");
    const newUser = new user({
      username,
      email: HashedEmail
    });
    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error registering user", error });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email } = req.body;
    const HashedEmail = crypto.createHash("sha256").update(email).digest("hex");
    const user = await user.findOne({ email: HashedEmail });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const token = jwt.sign({ id: user._id }, config.JWT_SECRET, { expiresIn: "1h" });
    res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    res.status(500).json({ message: "Error logging in", error });
  }
};

const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await user.findById(id);
    if (!user) {
      res.status(404).json({ message: "User not found" });
      res.redirect("/login");
      return;
    }
    res.status(200).json({ message: "User found", user });
  } catch (error) {
    res.status(500).json({ message: "Error fetching user", error });
  }
};

module.exports = { registerUser, loginUser, getUser };