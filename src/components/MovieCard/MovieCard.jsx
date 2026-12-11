import React from "react";
import "./MovieCard.css";
import { IMAGE_BASE } from "../../api";

function MovieCard({ movie, onClick, isFavorite, onToggleFavorite }) {
  const title = movie.title || movie.name;
  const date = movie.release_date || movie.first_air_date;
  const year = date ? date.slice(0, 4) : "";
  const image = movie.poster_path || movie.backdrop_path;
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;

  return (
    <div className={`movie_card ${isFavorite ? "movie_card--favorite" : ""}`}>
      {/* Invisible button stretched over the whole card: opens the modal */}
      <button
        type="button"
        className="movie_open"
        onClick={onClick}
        aria-label={`View details for ${title}`}
      />
      <div className="movie_poster">
        {image ? (
          <img src={`${IMAGE_BASE}/w500${image}`} alt="" loading="lazy" />
        ) : (
          <div className="movie_poster_fallback">{title}</div>
        )}
        {rating && <span className="movie_rating">★ {rating}</span>}
        <div className="movie_overlay">
          <p className="movie_overview">{movie.overview}</p>
          <div className="movie_actions">
            <span className="movie_more">View details</span>
            <button
              type="button"
              className="movie_fav"
              onClick={onToggleFavorite}
              aria-pressed={isFavorite}
              aria-label={
                isFavorite
                  ? `Remove ${title} from favorites`
                  : `Add ${title} to favorites`
              }
              title={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.8l2.85 5.78 6.38.93-4.62 4.5 1.09 6.35L12 17.36l-5.7 3 1.09-6.35-4.62-4.5 6.38-.93L12 2.8z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <h2 className="movie_title">{title}</h2>
      {year && <p className="movie_year">{year}</p>}
    </div>
  );
}

export default MovieCard;
