const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
	res.status(200).json({ message: "Welcome" });
});

router.post("/reg", (req, res) => {
	res.status(501).json({ message: "Registration endpoint" });
});

router.post("/login", (req, res) => {
	res.status(501).json({ message: "Login endpoint" });
});

router.get("/pokedesk", (req, res) => {
	res.status(200).json({ message: "Pokédex" });
});

module.exports = router;
