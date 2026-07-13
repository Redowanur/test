require('dotenv').config();
const express = require('express');
const { port } = require('./env');
const { auth } = require('./middlewares/auth');
const connectDB = require('./config/database');
const User = require('./models/user');

const app = express();

app.use(express.json());

// Get single user data
app.get('/api/v1/user', async (req, res) => {
	try {
		const user = await User.findOne(req.body);
		user && res.send(user);
		res.send('No user found with this info');
	} catch (e) {
		console.error(e);
		res.status(400).send(`Something went wrong: ${e.message}`);
	}
})

// Get all user data
app.get('/api/v1/users', async (req, res) => {
	try {
		const users = await User.find();
		users.length && res.send(users);
		res.send('No user data available.');
	} catch (error) {
		console.error(error);
		res.status(400).send(`Something went wrong: ${error.message}`);
	}
})

// Create new user
app.post('/api/v1/user', async (req, res) => {
	const user = new User(req.body);

	try {
		await user.save();
		res.send('User created successfully');
	} catch (e) {
		console.error(e);
		res.status(400).send(e.message);
	}

})

// Delete a user
app.delete('/api/v1/user', async (req, res) => {
	try {
		await User.findByIdAndDelete(req.body.id);
		// await User.findOneAndDelete(req.body);
		res.send('User deleted successfully');
	} catch (e) {
		console.error(e);
		res.status(400).send(e.message);
	}
})

// Update a user
app.put('/api/v1/user', async (req, res) => {
	try {
		await User.findByIdAndUpdate(req.body.id, req.body);
		res.send('User updated successfully');
	} catch (e) {
		console.error(e);
		res.status(400).send(e.message);
	}
})

app.use((req, res) => {
	res.send('No path available.');
})

const startServer = async () => {
	try {
		await connectDB();
		app.listen(port, () => {
			console.log(`Backend started at port ${port}`);
		})
	} catch (error) {
		console.error(error);
	}
}

startServer()