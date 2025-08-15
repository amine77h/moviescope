import React from 'react';
import movies from '../data/movies.json';
import MovieCard from './MovieCard';
import './MovieList.css';

const MovieList = () => {
  return (
    <div className="movie-list">
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;
