const express = require("express");
const {
  registerUser,
  loginUser,
  getUser,
  getRandomPokemon,
} = require("../controller/poke.controller");
const authenticate = require("../middleware/auth");


const router = express.Router();

router.post("/reg", registerUser);

router.post("/login", loginUser);

router.get("/pokedesk", (req, res) => {
	res.status(200).json({ message: "Pokédex" });
});

router.get("/user/:id", getUser);

router.get("/pokemon/random", authenticate, getRandomPokemon);

module.exports = router;
