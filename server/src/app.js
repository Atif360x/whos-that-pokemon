const express = require('express');
const app = express();
const userRoutes = require('./routes/poke.routes');
const cors = require('cors');

app.use(cors());
app.use(express.json());
app.use("/api", userRoutes);

module.exports = app;