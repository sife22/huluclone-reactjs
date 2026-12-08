const API_KEY = process.env.REACT_APP_MOVIES_API_KEY;

export const IMAGE_BASE = "https://image.tmdb.org/t/p";

const requests = {
  fetchTrending: `/trending/all/day?api_key=${API_KEY}&language=en-US`,
  fetchTopRated: `/movie/top_rated?api_key=${API_KEY}&language=en-US`,
  fetchPopular: `/movie/popular?api_key=${API_KEY}&language=en-US`,
  fetchActionMovies: `/discover/movie?api_key=${API_KEY}&with_genres=28`,
  fetchComedyMovie: `/discover/movie?api_key=${API_KEY}&with_genres=35`,
  fetchDocumentaryMovies: `/discover/movie?api_key=${API_KEY}&with_genres=99`,
  fetchDramaMovies: `/discover/movie?api_key=${API_KEY}&with_genres=18`,
  fetchWesternMovies: `/discover/movie?api_key=${API_KEY}&with_genres=37`,
  fetchMovieName: `/search/movie?api_key=${API_KEY}&query=`,
};

export const categories = [
  { key: "trending", label: "Trending", url: requests.fetchTrending },
  { key: "popular", label: "Popular", url: requests.fetchPopular },
  { key: "top_rated", label: "Top Rated", url: requests.fetchTopRated },
  { key: "action", label: "Action", url: requests.fetchActionMovies },
  { key: "comedy", label: "Comedy", url: requests.fetchComedyMovie },
  { key: "drama", label: "Drama", url: requests.fetchDramaMovies },
  { key: "western", label: "Western", url: requests.fetchWesternMovies },
  {
    key: "documentary",
    label: "Documentary",
    url: requests.fetchDocumentaryMovies,
  },
];

export const searchUrl = (query) =>
  requests.fetchMovieName + encodeURIComponent(query);

export const detailsUrl = (mediaType, id) =>
  `/${mediaType}/${id}?api_key=${API_KEY}&language=en-US&append_to_response=videos`;

export default requests;
