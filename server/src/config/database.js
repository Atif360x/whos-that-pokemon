const mongoose = require('mongoose');
const databaseConfig = require('./config');

const connectDatabase = async () => {
	try {
		await mongoose.connect(databaseConfig.MONGO_URI);
		console.log('Database connected');
	} catch (error) {
		console.error('Database connection failed:', error.message);
		process.exit(1);
	}
};

module.exports = connectDatabase;
