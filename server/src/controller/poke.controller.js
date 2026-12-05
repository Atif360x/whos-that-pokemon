const User = require("../model/user.model");
const crypto = require("node:crypto");
const jwt = require("jsonwebtoken");
const config = require("../config/config");
const {
  getUserPokemons,
  fetchRandomUnownedPokemon,
  fetchPokemonById,
  catchPokemon,
  NoAvailablePokemonError,
  PokemonApiError,
} = require("../services/pokemon");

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

// ------------------------ pokemon related functions ------------------------ //

const handleError = (err, res) => {
  if (err instanceof NoAvailablePokemonError)
    return res.status(404).json({ message: err.message });
  if (err instanceof PokemonApiError)
    return res.status(502).json({ message: "PokéAPI is down, try again" });
  if (err.name === "CastError")
    return res.status(400).json({ message: "Invalid user id" });
  console.error(err);
  res.status(500).json({ message: "Something went wrong" });
};

const getRandomPokemon = async (req, res) => {
  try {
    const owned = await getUserPokemons(req.params.userId);
    const pokemon = await fetchRandomUnownedPokemon(owned);
    res.json({
      id: pokemon.id,
      name: pokemon.name,
      sprite: pokemon.sprites.back_shiny,
    });
  } catch (err) {
    handleError(err, res);
  }
};

const catchOne = async (req, res) => {
  try {
    const pokemon = await fetchPokemonById(req.body.id); // validate server-side
    const saved = await catchPokemon(req.params.userId, pokemon);
    if (!saved) return res.status(409).json({ message: "Already caught" });
    res.status(201).json({ message: `Caught ${pokemon.name}!` });
  } catch (err) {
    handleError(err, res);
  }
};


module.exports = { registerUser, loginUser, getUser, getRandomPokemon, catchOne };