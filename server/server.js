const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const port = 3001;

// Helper to read the JSON file
const getMovieData = () => {
  const filePath = path.join(__dirname, 'movies_metadata.json');
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
};

// Requirement: Fetch all movies for the grid
app.get("/api/movies", (req, res) => {
  try {
    const data = getMovieData();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Could not load movies" });
  }
});

// Requirement: Fetch single movie for Detail View
app.get("/api/movies/:id", (req, res) => {
  try {
    const data = getMovieData();
    const movie = data.find(m => String(m.id) === req.params.id);
    res.json(movie);
  } catch (err) {
    res.status(500).json({ error: "Movie not found" });
  }
});

app.listen(port, () => {
  console.log(`❇️ Express server is running on port ${port}`);
});