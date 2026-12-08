import React, { useEffect, useState } from "react";
import MovieCard from "../MovieCard/MovieCard";
import "./Home.css";
import axios from "../../axios";

function Home({ requestUrl, heading, onSelectMovie }) {
  const [movies, setMovies] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    axios
      .get(requestUrl)
      .then((response) => {
        if (cancelled) return;
        // Ignore people returned by the "trending/all" endpoint.
        const results = response.data.results.filter(
          (item) => item.media_type !== "person"
        );
        setMovies(results);
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [requestUrl]);

  return (
    <main className="home">
      <h1 className="home_heading">{heading}</h1>

      {status === "error" && (
        <p className="home_message">
          Couldn't load movies. Check your API key and connection.
        </p>
      )}

      {status === "ready" && movies.length === 0 && (
        <p className="home_message">No movies found.</p>
      )}

      <div className="home_grid">
        {status === "loading"
          ? Array.from({ length: 12 }, (_, i) => (
              <div className="skeleton" key={i} />
            ))
          : movies.map((movie) => (
              <MovieCard
                movie={movie}
                key={movie.id}
                onClick={() => onSelectMovie(movie)}
              />
            ))}
      </div>
    </main>
  );
}

export default Home;
