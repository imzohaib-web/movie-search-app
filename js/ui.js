// ============================================================
// ui.js — Everything that touches the DOM lives here.
// No API calls or business logic in this file.
// ============================================================

import { IMG_BASE_URL } from "./api.js";

// Grab the elements we'll update throughout the app's lifecycle
const resultsGrid = document.getElementById("results-grid");
const statusMessage = document.getElementById("status-message");
const loader = document.getElementById("loader");
const resultsSection = document.getElementById("results-section");
const resultsCount = document.getElementById("results-count");

// ── Visibility helpers ────────────────────────────────────────

export function showLoader() {
  loader.hidden = false;
  statusMessage.hidden = true;
  resultsSection.hidden = true;
}

export function hideLoader() {
  loader.hidden = true;
}

/**
 * Shows a user-facing message (empty search, no results, API error, etc.)
 * @param {string} text - The message to display.
 * @param {"info"|"error"} type - Controls the icon and colour.
 */
export function showMessage(text, type = "info") {
  statusMessage.hidden = false;
  resultsSection.hidden = true;

  const icon = type === "error" ? "⚠️" : "🎬";
  statusMessage.innerHTML = `
    <span class="status-icon">${icon}</span>
    <p>${text}</p>
  `;
  statusMessage.className = `status-message ${type}`;
}

// ── Card rendering ────────────────────────────────────────────

/**
 * Builds a single media card element from a TMDB result object.
 * Handles missing posters, missing dates, and missing overviews gracefully.
 *
 * @param {Object} item - A single movie or TV show object from the API.
 * @returns {HTMLElement} - The fully constructed card element.
 */
function createCard(item) {
  // Normalise fields — movies and TV shows use slightly different key names
  const title = item.title || item.name || "Untitled";
  const releaseDate = item.release_date || item.first_air_date;
  const year = releaseDate ? releaseDate.slice(0, 4) : "N/A";
  const overview = item.overview || "No description available.";
  const rating = item.vote_average ? item.vote_average.toFixed(1) : "N/A";
  const mediaLabel = item.media_type === "tv" ? "TV" : "Movie";

  // Truncate long overviews so every card stays the same height
  const shortOverview = overview.length > 150 ? overview.slice(0, 147) + "…" : overview;

  // Determine the rating colour class based on score
  let ratingClass = "rating-low";
  if (item.vote_average >= 7) ratingClass = "rating-high";
  else if (item.vote_average >= 5) ratingClass = "rating-mid";

  const card = document.createElement("article");
  card.className = "media-card";

  card.innerHTML = `
    <div class="card-poster">
      <img
        src="${item.poster_path ? IMG_BASE_URL + item.poster_path : ""}"
        alt="Poster for ${title}"
        loading="lazy"
        onerror="this.parentElement.classList.add('no-poster'); this.remove();"
      />
      <span class="media-badge">${mediaLabel}</span>
      <div class="card-overlay">
        <p class="overview-text">${shortOverview}</p>
      </div>
    </div>
    <div class="card-info">
      <h3 class="card-title" title="${title}">${title}</h3>
      <div class="card-meta">
        <span class="release-year">📅 ${year}</span>
        <span class="rating ${ratingClass}">⭐ ${rating}</span>
      </div>
    </div>
  `;

  return card;
}

/**
 * Renders a list of media items as cards inside the results grid.
 * @param {Array} results - Array of TMDB movie/TV objects.
 * @param {string} query - Original search term, used in the count label.
 */
export function renderResults(results, query) {
  // Clear any previously displayed cards
  resultsGrid.innerHTML = "";

  statusMessage.hidden = true;
  resultsSection.hidden = false;

  // Update the results count label
  resultsCount.textContent = `${results.length} result${results.length !== 1 ? "s" : ""} for "${query}"`;

  // Build and append each card to the grid
  results.forEach((item) => {
    const card = createCard(item);
    resultsGrid.appendChild(card);
  });
}