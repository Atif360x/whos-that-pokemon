const dotenv = require('dotenv');
dotenv.config();

const databaseConfig = {
  MONGO_URI: process.env.MONGO_URI,
};

module.exports = databaseConfig;