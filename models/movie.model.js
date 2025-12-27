const mongoose = require('mongoose');

/**
 * Define the schema of the movie resource to be stored in the database
 */
const movieSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    casts: {
      type: [String],
      required: true
    },
    trailerUrl: {
      type: String,
      required: true
    },
    language: {
      type: String,
      required: true,
      default: 'English'
    },
    releaseDate: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true,            // Adds createdAt and updatedAt fields
    versionKey: false,           // Removes __v field
    collection: 'movies'         // Explicit collection name
  }
);

/**
 * Export the Movie model mapped to the movieSchema
 */
module.exports = mongoose.model('Movie', movieSchema);
