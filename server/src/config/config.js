const dotenv = require('dotenv');
dotenv.config();

const databaseConfig = {
  MONGO_URI: process.env.MONGO_URI,
};

const emailHashSecret = process.env.EMAIL_HASH_SECRET;
const jwtSecret = process.env.JWT_SECRET;

module.exports = {
  ...databaseConfig,
  EMAIL_HASH_SECRET: emailHashSecret,
  JWT_SECRET: jwtSecret
};