import React from "react";
import { useParams, Link } from "react-router-dom";
import "./MovieDetail.css";
import moviesData from "../data/movies.json";

function MovieDetail() {
  const { id } = useParams();
  const movie = moviesData.find((m) => m.id === parseInt(id));

  if (!movie) return <div>Film introuvable</div>;

  return (
    <div className="movie-detail">
      <h2>{movie.title}</h2>
      <img src={movie.image_url} alt={movie.title} style={{ width: "300px" }} />
      <p>{movie.year} • {movie.genre}</p>
      <p>⭐ {movie.rating}</p>
      <p>{movie.summary}</p>
      <Link to="/">⬅ Retour</Link>
    </div>
  );
}

export default MovieDetail;
