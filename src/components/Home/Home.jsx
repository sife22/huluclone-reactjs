import React, { useEffect, useState } from "react";
import MovieCard from "../MovieCard/MovieCard";
import "./Home.css";
import axios from "../../axios";
import { favoriteKey } from "../../useFavorites";

// Shows `movies` when given (favorites), otherwise fetches `requestUrl`.
function Home({
  requestUrl,
  movies: providedMovies,
  emptyMessage,
  heading,
  onSelectMovie,
  isFavorite,
  onToggleFavorite,
}) {
  const [fetchedMovies, setFetchedMovies] = useState([]);
  const [fetchStatus, setFetchStatus] = useState("loading");

  useEffect(() => {
    if (!requestUrl) return;
    let cancelled = false;
    setFetchStatus("loading");

    axios
      .get(requestUrl)
      .then((response) => {
        if (cancelled) return;
        // Ignore people returned by the "trending/all" endpoint.
        const results = response.data.results.filter(
          (item) => item.media_type !== "person"
        );
        setFetchedMovies(results);
        setFetchStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setFetchStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [requestUrl]);

  const movies = providedMovies || fetchedMovies;
  const status = providedMovies ? "ready" : fetchStatus;

  return (
    <main className="home">
      <h1 className="home_heading">{heading}</h1>

      {status === "error" && (
        <p className="home_message">
          Couldn't load movies. Check your API key and connection.
        </p>
      )}

      {status === "ready" && movies.length === 0 && (
        <p className="home_message">{emptyMessage}</p>
      )}

      <div className="home_grid">
        {status === "loading"
          ? Array.from({ length: 12 }, (_, i) => (
              <div className="skeleton" key={i} />
            ))
          : movies.map((movie) => (
              <MovieCard
                movie={movie}
                key={favoriteKey(movie)}
                onClick={() => onSelectMovie(movie)}
                isFavorite={isFavorite(movie)}
                onToggleFavorite={() => onToggleFavorite(movie)}
              />
            ))}
      </div>
    </main>
  );
}

export default Home;
