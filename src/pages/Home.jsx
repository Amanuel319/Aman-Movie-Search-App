import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Bookmark } from 'lucide-react';
import MovieGrid from '../components/MovieGrid';
import SearchBar from '../components/SearchBar';
import { storage } from '../utils/storage';
import { fetchPopularMovies, searchMoviesApi } from '../api/tmdb';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    setFavorites(storage.get('favorites', []));
    setWatchlist(storage.get('watchlist', []));
  }, []);

  // Load popular movies on first load
  useEffect(() => {
    const loadPopular = async () => {
      try {
        setLoading(true);
        const data = await fetchPopularMovies();
        setMovies(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadPopular();
  }, []);

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (!query.trim()) {
      // if search is cleared, reload popular
      const data = await fetchPopularMovies();
      setMovies(data);
      return;
    }
    try {
      setLoading(true);
      const results = await searchMoviesApi(query);
      setMovies(results);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold text-white">
              🎬 MovieDB
            </Link>
            <div className="flex items-center gap-4">
              <Link
                to="/favorites"
                className="flex items-center gap-2 rounded-lg bg-gray-800 px-4 py-2 text-white transition hover:bg-gray-700"
              >
                <Heart className="h-5 w-5" />
                <span className="hidden sm:inline">Favorites</span>
                {favorites.length > 0 && (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-xs">
                    {favorites.length}
                  </span>
                )}
              </Link>
              <Link
                to="/watchlist"
                className="flex items-center gap-2 rounded-lg bg-gray-800 px-4 py-2 text-white transition hover:bg-gray-700"
              >
                <Bookmark className="h-5 w-5" />
                <span className="hidden sm:inline">Watchlist</span>
                {watchlist.length > 0 && (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-xs">
                    {watchlist.length}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8 text-center">
          <h1 className="mb-4 text-5xl font-bold text-white">Discover Movies</h1>
          <p className="mb-8 text-xl text-gray-400">Search millions of movies from TMDB</p>
          <div className="mx-auto max-w-2xl">
            <SearchBar onSearch={handleSearch} onInputChange={handleSearch} />
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'Popular Movies'}
          </h2>
          <p className="text-gray-400">{movies.length} movies</p>
        </div>

        <MovieGrid movies={movies} loading={loading} />
      </div>
    </div>
  );
};

export default Home;