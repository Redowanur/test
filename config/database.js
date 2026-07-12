const mongoose = require('mongoose');
const { mongoConnectionString } = require('../env');

const connectDB = async () => {
    try {
        await mongoose.connect(mongoConnectionString+'test');
        console.log('Database connected successfully');
    } catch (err) {
        console.error(err);
    }
}

module.exports = connectDB;