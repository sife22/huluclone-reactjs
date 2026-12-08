import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import MovieModal from "./components/MovieModal/MovieModal";
import { useCallback, useState } from "react";
import { categories, searchUrl } from "./api";

function App() {
  const [activeCategory, setActiveCategory] = useState("action");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const category = categories.find((c) => c.key === activeCategory);
  const requestUrl = searchQuery ? searchUrl(searchQuery) : category.url;
  const heading = searchQuery
    ? `Results for “${searchQuery}”`
    : category.label;

  const closeModal = useCallback(() => setSelectedMovie(null), []);

  const selectCategory = (key) => {
    setSearchQuery("");
    setActiveCategory(key);
  };

  return (
    <div className="app">
      <Navbar
        activeCategory={searchQuery ? null : activeCategory}
        onSelectCategory={selectCategory}
        onSearch={setSearchQuery}
      />
      <Home
        requestUrl={requestUrl}
        heading={heading}
        onSelectMovie={setSelectedMovie}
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
