import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "hulu_favorites";

// Movies and TV shows can share the same TMDB id, so key on both.
export const favoriteKey = (movie) =>
  `${movie.media_type === "tv" || (!movie.title && movie.name) ? "tv" : "movie"}-${movie.id}`;

// Keep only what the card and modal need to render without refetching.
const pick = (movie) => ({
  id: movie.id,
  media_type: movie.media_type,
  title: movie.title,
  name: movie.name,
  overview: movie.overview,
  poster_path: movie.poster_path,
  backdrop_path: movie.backdrop_path,
  release_date: movie.release_date,
  first_air_date: movie.first_air_date,
  vote_average: movie.vote_average,
});

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function useFavorites() {
  const [favorites, setFavorites] = useState(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = useCallback(
    (movie) => favorites.some((f) => favoriteKey(f) === favoriteKey(movie)),
    [favorites]
  );

  const toggleFavorite = useCallback((movie) => {
    setFavorites((current) => {
      const key = favoriteKey(movie);
      return current.some((f) => favoriteKey(f) === key)
        ? current.filter((f) => favoriteKey(f) !== key)
        : [pick(movie), ...current];
    });
  }, []);

  return { favorites, isFavorite, toggleFavorite };
}
