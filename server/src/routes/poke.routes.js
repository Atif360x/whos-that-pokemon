const express = require("express");
const { registerUser, loginUser, getUser } = require("../controller/poke.controller");


const router = express.Router();

router.post("/reg", (req, res), registerUser);

router.post("/login", (req, res), loginUser);

router.get("/pokedesk", (req, res) => {
	res.status(200).json({ message: "Pokédex" });
});

router.get("/user/:id", (req, res), getUser);

module.exports = router;
