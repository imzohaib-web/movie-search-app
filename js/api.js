// ============================================================
// api.js — All TMDB API communication lives here.
// Nothing in this file touches the DOM.
// ============================================================

// API key is imported from config.js (which is ignored in Git to prevent public exposure).
// To run locally, copy js/config.example.js to js/config.js and insert your API key.
import { API_KEY } from "./config.js";

const BASE_URL = "https://api.themoviedb.org/3";
export const IMG_BASE_URL = "https://image.tmdb.org/t/p/w500";

/**
 * Searches TMDB for movies and TV shows matching the given query.
 * Returns a combined, sorted list of results.
 *
 * @param {string} query - The search term entered by the user.
 * @returns {Promise<Array>} - Array of movie/TV result objects.
 */
export async function searchMedia(query) {
  // Encode the query so special characters don't break the URL
  const encodedQuery = encodeURIComponent(query.trim());

  // Fire both movie and TV searches at the same time for speed
  const [movieRes, tvRes] = await Promise.all([
    fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodedQuery}&language=en-US&page=1`),
    fetch(`${BASE_URL}/search/tv?api_key=${API_KEY}&query=${encodedQuery}&language=en-US&page=1`),
  ]);

  // If either response is not OK, throw a readable error
  if (!movieRes.ok || !tvRes.ok) {
    throw new Error("Failed to fetch results. Please check your API key or try again.");
  }

  const movieData = await movieRes.json();
  const tvData = await tvRes.json();

  // Tag each result so we know whether it's a movie or TV show later
  const movies = movieData.results.map((item) => ({ ...item, media_type: "movie" }));
  const tvShows = tvData.results.map((item) => ({ ...item, media_type: "tv" }));

  // Merge both lists and sort by popularity (highest first)
  const combined = [...movies, ...tvShows].sort((a, b) => b.popularity - a.popularity);

  return combined;
}