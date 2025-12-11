// Importing required packages
const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load environment variables
dotenv.config();

// Create express app
const app = express();

// Middleware to parse request body
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Sample GET Route
app.get('/home', (req, res) => {
    console.log("Hitting /home");
    return res.json({
        success: true,
        message: "Fetched home"
    });
});

// Start the server
app.listen(process.env.PORT, async () => {

    console.log(`Server started on Port ${process.env.PORT} !!`);

    // MongoDB connection
    mongoose.connect(process.env.DB_URL, {})
        .then(() => {
            console.log("Connected to mongo");
        })
        .catch((err) => {
            console.log("Not able to connect mongo", err);
        });
});
