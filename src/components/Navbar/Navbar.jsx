import React, { useState } from "react";
import "./Navbar.css";
import { categories } from "../../api";

function Navbar({
  activeCategory,
  favoritesCount,
  onSelectCategory,
  onSearch,
}) {
  const [movieName, setMovieName] = useState("");

  const findMovie = (e) => {
    e.preventDefault();
    const query = movieName.trim();
    if (!query) return;
    onSearch(query);
    setMovieName("");
  };

  return (
    <header className="navbar">
      <div className="navbar_top">
        <button
          type="button"
          className="hulu_logo"
          onClick={() => onSelectCategory("trending")}
          aria-label="Home"
        >
          hulu
        </button>
        <form className="search" onSubmit={findMovie} role="search">
          <svg
            className="search_icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="M10.5 3a7.5 7.5 0 0 1 5.96 12.06l4.24 4.24-1.4 1.4-4.24-4.24A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z"
              fill="currentColor"
            />
          </svg>
          <input
            className="search_input"
            type="text"
            placeholder="Search movies..."
            aria-label="Search movies"
            onChange={(e) => setMovieName(e.target.value)}
            value={movieName}
          />
          <button className="search_button" type="submit">
            Search
          </button>
        </form>
      </div>
      <nav className="navbar_bottom">
        <button
          type="button"
          className={`category category--favorites ${
            activeCategory === "favorites" ? "category--active" : ""
          }`}
          onClick={() => onSelectCategory("favorites")}
        >
          <span aria-hidden="true">★</span> Favorites
          {favoritesCount > 0 && (
            <span className="category_count">{favoritesCount}</span>
          )}
        </button>
        {categories.map((category) => (
          <button
            type="button"
            key={category.key}
            className={`category ${
              activeCategory === category.key ? "category--active" : ""
            }`}
            onClick={() => onSelectCategory(category.key)}
          >
            {category.label}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
