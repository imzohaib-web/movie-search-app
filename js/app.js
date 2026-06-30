

import { searchMedia } from "./api.js";
import { showLoader, hideLoader, showMessage, renderResults } from "./ui.js";

// DOM references for the search controls
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");

// ── Core search flow ──────────────────────────────────────────


async function handleSearch() {
  const query = searchInput.value.trim();


  if (!query) {
    showMessage("Type a movie or TV show title to search.", "info");
    return;
  }

  showLoader();

  try {
    const results = await searchMedia(query);

    hideLoader();

    if (results.length === 0) {
      showMessage(`No results found for "${query}". Try a different title.`, "info");
      return;
    }

    renderResults(results, query);
  } catch (error) {
    hideLoader();
    // Show the error message from api.js, or a generic fallback
    showMessage(error.message || "Something went wrong. Please try again.", "error");
    console.error("Search error:", error);
  }
}

// ── Event listeners ───────────────────────────────────────────

// Button click
searchBtn.addEventListener("click", handleSearch);

// Enter key inside the input field
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") handleSearch();
});

// ── Initial state ─────────────────────────────────────────────

// Show a welcoming prompt when the page first loads
showMessage("Search for any movie or TV show.", "info");