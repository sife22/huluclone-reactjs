import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import MovieModal from "./components/MovieModal/MovieModal";
import { useCallback, useState } from "react";
import { categories, searchUrl } from "./api";
import useFavorites from "./useFavorites";

function App() {
  const [activeCategory, setActiveCategory] = useState("action");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  const showFavorites = !searchQuery && activeCategory === "favorites";
  const category = categories.find((c) => c.key === activeCategory);

  let requestUrl = null;
  let heading = "Favorites";
  if (searchQuery) {
    requestUrl = searchUrl(searchQuery);
    heading = `Results for “${searchQuery}”`;
  } else if (!showFavorites) {
    requestUrl = category.url;
    heading = category.label;
  }

  const closeModal = useCallback(() => setSelectedMovie(null), []);

  const selectCategory = (key) => {
    setSearchQuery("");
    setActiveCategory(key);
  };

  return (
    <div className="app">
      <Navbar
        activeCategory={searchQuery ? null : activeCategory}
        favoritesCount={favorites.length}
        onSelectCategory={selectCategory}
        onSearch={setSearchQuery}
      />
      <Home
        requestUrl={requestUrl}
        movies={showFavorites ? favorites : null}
        emptyMessage={
          showFavorites
            ? "No favorites yet. Click the ☆ on a movie to save it here."
            : "No movies found."
        }
        heading={heading}
        onSelectMovie={setSelectedMovie}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
      />
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default App;
