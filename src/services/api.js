/* https://www.themoviedb.org/settings/api */
const API_KEY = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmNTBmZmQxYjIwNmY1NzM2YjlhYzQxMDdkMmZlNmZlYSIsIm5iZiI6MTc3NTU1NzQxMy40MzI5OTk4LCJzdWIiOiI2OWQ0ZGIyNTY1NGI2OWNiYzdjYmZmYmUiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.clhrmX1lw-tZhKiNhgFvfROID6ZRu6MjaeDNHQ0xzDk";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  const data = await response.json();
  return data.results;
};

export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}`
  );
  const data = await response.json();
  return data.results;
};
