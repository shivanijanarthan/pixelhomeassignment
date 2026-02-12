import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    fetch('/api/movies')
      .then(res => res.json())
      .then(data => setMovies(Array.isArray(data) ? data : []));
  }, []);

  const handleMovieClick = (id) => {
    fetch(`/api/movies/${id}`)
      .then(res => res.json())
      .then(data => setSelectedMovie(data));
  };

  // Requirement: Single Movie Detail Page
  if (selectedMovie) {
    return (
      <div className="container">
        <button className="back-btn" onClick={() => setSelectedMovie(null)}>← Back to Gallery</button>
        <div className="details-card">
          <img 
            src={`https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}`} 
            alt={selectedMovie.title} 
            className="detail-poster"
          />
          <div className="info">
            <h2>{selectedMovie.title}</h2>
            {/* Requirement: Date Localization */}
            <p className="date">Released: {new Date(selectedMovie.release_date).toLocaleDateString()}</p>
            <div className="metadata-list">
              {Object.entries(selectedMovie).map(([key, value]) => (
                <p key={key}><strong>{key.replace('_', ' ')}:</strong> {String(value)}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Requirement: Responsive Movie Grid
  return (
    <div className="container">
      <h1 className="main-title">Nice Movies</h1>
      <div className="movie-grid">
        {movies.map(movie => (
          <div key={movie.id} className="movie-card" onClick={() => handleMovieClick(movie.id)}>
            <img 
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
              alt={movie.title} 
              className="grid-poster"
            />
            <div className="card-content">
              <h3>{movie.title}</h3>
              <p className="rating">★ {movie.vote_average}/10</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;