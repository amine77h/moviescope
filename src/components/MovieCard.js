import React from 'react';
import './MovieCard.css';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div className="movie-card">
        <h3>{movie.title} ({movie.year})</h3>
        <p>{movie.genre}</p>
        <img
          src={movie.image_url}
          alt={movie.title}
          style={{ width: "100%", height: "auto" }}
        />
      </div>
    </Link>
  );
};

export default MovieCard;
