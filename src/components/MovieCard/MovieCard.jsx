import React from "react";
import "./MovieCard.css";
import { IMAGE_BASE } from "../../api";

function MovieCard({ movie, onClick }) {
  const title = movie.title || movie.name;
  const date = movie.release_date || movie.first_air_date;
  const year = date ? date.slice(0, 4) : "";
  const image = movie.poster_path || movie.backdrop_path;
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;

  return (
    <button type="button" className="movie_card" onClick={onClick}>
      <div className="movie_poster">
        {image ? (
          <img src={`${IMAGE_BASE}/w500${image}`} alt="" loading="lazy" />
        ) : (
          <div className="movie_poster_fallback">{title}</div>
        )}
        {rating && <span className="movie_rating">★ {rating}</span>}
        <div className="movie_overlay">
          <p className="movie_overview">{movie.overview}</p>
          <span className="movie_more">View details</span>
        </div>
      </div>
      <h2 className="movie_title">{title}</h2>
      {year && <p className="movie_year">{year}</p>}
    </button>
  );
}

export default MovieCard;
