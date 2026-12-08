import React, { useEffect, useRef, useState } from "react";
import "./MovieModal.css";
import axios from "../../axios";
import { IMAGE_BASE, detailsUrl } from "../../api";

function formatRuntime(minutes) {
  if (!minutes) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h}h ${m}min` : `${m}min`;
}

function MovieModal({ movie, onClose }) {
  const [details, setDetails] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const closeButtonRef = useRef(null);

  const mediaType =
    movie.media_type === "tv" || (!movie.title && movie.name) ? "tv" : "movie";

  // Fetch full details (genres, runtime, trailer...)
  useEffect(() => {
    let cancelled = false;
    axios
      .get(detailsUrl(mediaType, movie.id))
      .then((response) => {
        if (!cancelled) setDetails(response.data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [mediaType, movie.id]);

  // Close with Escape, lock page scroll, focus the close button
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("modal-open");
    closeButtonRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [onClose]);

  const data = { ...movie, ...details };
  const title = data.title || data.name;
  const date = data.release_date || data.first_air_date;
  const year = date ? date.slice(0, 4) : null;
  const runtime =
    mediaType === "tv"
      ? data.number_of_seasons &&
        `${data.number_of_seasons} season${data.number_of_seasons > 1 ? "s" : ""}`
      : formatRuntime(data.runtime);
  const rating = data.vote_average ? data.vote_average.toFixed(1) : null;
  const backdrop = data.backdrop_path || data.poster_path;

  const videos = details?.videos?.results || [];
  const trailer =
    videos.find((v) => v.site === "YouTube" && v.type === "Trailer") ||
    videos.find((v) => v.site === "YouTube");

  return (
    <div className="modal_backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="modal_close"
          onClick={onClose}
          aria-label="Close"
        >
          ✕
        </button>

        <div className="modal_hero">
          {showTrailer && trailer ? (
            <iframe
              className="modal_trailer"
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
              title={`${title} trailer`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <>
              {backdrop && (
                <img
                  className="modal_hero_img"
                  src={`${IMAGE_BASE}/w1280${backdrop}`}
                  alt=""
                />
              )}
              <div className="modal_hero_fade" />
            </>
          )}
        </div>

        <div className="modal_body">
          {data.poster_path && (
            <img
              className="modal_poster"
              src={`${IMAGE_BASE}/w342${data.poster_path}`}
              alt={title}
            />
          )}

          <div className="modal_info">
            <h2 id="modal-title" className="modal_title">
              {title}
            </h2>
            {data.tagline && <p className="modal_tagline">{data.tagline}</p>}

            <div className="modal_meta">
              {rating && <span className="modal_rating">★ {rating}</span>}
              {year && <span>{year}</span>}
              {runtime && <span>{runtime}</span>}
              {data.original_language && (
                <span className="modal_lang">
                  {data.original_language.toUpperCase()}
                </span>
              )}
            </div>

            {data.genres?.length > 0 && (
              <div className="modal_genres">
                {data.genres.map((g) => (
                  <span key={g.id} className="modal_genre">
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            <p className="modal_overview">
              {data.overview || "No description available."}
            </p>

            {trailer && (
              <button
                type="button"
                className="modal_play"
                onClick={() => setShowTrailer((v) => !v)}
              >
                {showTrailer ? "■ Hide trailer" : "▶ Watch trailer"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;
