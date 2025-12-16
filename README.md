# Movie Search App

A beautiful movie search application built with React, JavaScript, and TailwindCSS. Browse, search, and discover your favorite movies!

## Features

- 🎬 **Browse Movies** - View a collection of popular movies
- 🔍 **Search** - Search movies by title, director, actor, or genre
- 📱 **Categories** - Filter by Popular, Top Rated, Action, Drama, Sci-Fi, etc.
- ❤️ **Favorites** - Save your favorite movies
- 📋 **Watchlist** - Keep track of movies you want to watch
- 🎥 **Movie Details** - View detailed information about each movie
- 🎯 **Similar Movies** - Discover similar movies based on genre
- 📱 **Responsive Design** - Works perfectly on all devices

## Tech Stack

- **React 18** - UI library
- **JavaScript** - Programming language
- **Vite** - Fast build tool
- **React Router** - Navigation
- **TailwindCSS** - Styling
- **Lucide React** - Icons

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Project Structure

```
movie-search-app/
├── src/
│   ├── components/          # Reusable components
│   │   ├── MovieCard.jsx
│   │   ├── SearchBar.jsx
│   │   ├── CategoryFilter.jsx
│   │   └── MovieGrid.jsx
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── MovieDetail.jsx
│   │   ├── Search.jsx
│   │   ├── Favorites.jsx
│   │   └── Watchlist.jsx
│   ├── types/              # Data structures
│   │   └── movie.js
│   ├── utils/              # Utility functions
│   │   ├── storage.js
│   │   └── movieUtils.js
│   ├── App.jsx
│   └── main.jsx
```

## Features Explained

### Home Page
- Browse all movies
- Search functionality
- Category filters
- Quick access to favorites and watchlist

### Movie Detail Page
- Full movie information
- Add to favorites/watchlist
- Watch trailer link
- Similar movies recommendations

### Search Page
- Search across all movies
- Results update in real-time

### Favorites & Watchlist
- View saved movies
- Persistent storage using localStorage

## Data

Currently uses mock data with 12 sample movies. To integrate with a real API:

1. Get an API key from [The Movie Database (TMDB)](https://www.themoviedb.org/)
2. Update `src/utils/movieUtils.js` to fetch from API
3. Add API key to `.env` file

## Customization

- Primary color: `#E50914` (Netflix red) - defined in `tailwind.config.js`
- Dark theme optimized
- All styles use TailwindCSS utility classes

## Notes

- All data is stored in localStorage (favorites and watchlist persist)
- Mock data is provided for demo purposes
- Perfect for learning React and modern web development
- Easy to extend with real API integration

