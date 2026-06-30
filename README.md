# MovieSearch — Movies & TV Search Web App

A sleek, responsive, and modern front-end application to search for movies and TV shows using the official [TMDB (The Movie Database) API](https://www.themoviedb.org/). Built with vanilla web technologies and an emphasis on clean architecture and high-fidelity UI design.

## Features

- **Unified Search**: Search for movies and TV shows in a single search bar.
- **Popularity-Sorted Results**: Media items are combined and sorted automatically by TMDB popularity rating.
- **Modern Responsive Design**: Glassmorphic elements, smooth hover micro-animations, and a responsive grid layout.
- **Robust Loading & Error States**: Graceful UI feedback with loader animations and descriptive errors.
- **Clean Architecture**: Separated into DOM manipulation (`ui.js`), API calls (`api.js`), and core application flow (`app.js`) using ES6 Modules.
- **API Key Security**: Configured to import API keys locally and prevent exposing credentials on version control systems.

---

## Tech Stack

- **Structure**: Semantic HTML5
- **Styling**: Vanilla CSS (CSS Grid, Flexbox, Custom Variables, Glassmorphism, Micro-animations)
- **Logic**: Vanilla ES6 JavaScript (Modules, Async/Await, Fetch API)
- **Data Source**: TMDB API (v3)

---

## Project Structure

```text
├── css/
│   └── style.css            # Custom CSS custom properties, grid layout & styling
├── js/
│   ├── api.js               # Handles fetching media results from TMDB
│   ├── app.js               # App entry point, event listeners, coordinates app flow
│   ├── config.js            # User API key (ignored by Git)
│   ├── config.example.js    # API Key template for public distribution
│   └── ui.js                # DOM rendering and UI state updates (spinners, messages)
├── .gitignore               # Excludes sensitive files (e.g., config.js) and editor settings
├── index.html               # Main entry page
└── README.md                # Project documentation
```
