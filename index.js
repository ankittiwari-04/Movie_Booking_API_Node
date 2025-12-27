// Importing required packages
const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Movie model
const Movie = require('./models/movie.model');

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

    try {
        // MongoDB connection
        await mongoose.connect(process.env.DB_URL);
        console.log("Connected to mongo");

        // Insert movie (fixed fields)
        await Movie.create({
            name: "Bacchan Pandey",
            description: "Comedy masala movie",
            casts: ["Akshay Kumar", "Kriti Sanon", "Jaqueline Fernandiz"],
            director: "Farhad Samji",
            trailerUrl: "https://www.youtube.com/watch?v=example",
            language: "Hindi",
            releaseDate: new Date("2025-12-25"),
            releaseStatus: "RELEASED"
        });

        console.log("Movie inserted successfully");

    } catch (err) {
        console.error("Not able to connect mongo", err);
    }
});
