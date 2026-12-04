const express = require("express");
const { registerUser, loginUser, getUser } = require("../controller/poke.controller");


const router = express.Router();

router.post("/reg", registerUser);

router.post("/login", loginUser);

router.get("/pokedesk", (req, res) => {
	res.status(200).json({ message: "Pokédex" });
});

router.get("/user/:id", getUser);

module.exports = router;
