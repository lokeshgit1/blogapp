const mongoose = require('mongoose');
const colors = require('colors'); 

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected".bgGreen.white);
    } catch (error) {
        console.error(`MongoDB connection error: ${error.message}`.bgRed.white);
        process.exit(1); // Exit process with failure
    }
};

module.exports = connectDB;