const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
	username: {
		type: String,
		required: true,
	},
	email: {
		type: String,
		required: true,
	},
	myPokemons: {
		type: [mongoose.Schema.Types.Mixed],
		default: [],
	},
});

module.exports = mongoose.model('User', userSchema);
