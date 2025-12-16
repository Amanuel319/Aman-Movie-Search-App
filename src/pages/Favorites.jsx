import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowLeft } from 'lucide-react';
import MovieGrid from '../components/MovieGrid';
import { storage } from '../utils/storage';
import { fetchMoviesByIds } from '../api/tmdb';

const Favorites = () => {
  const [favoriteMovies, setFavoriteMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      const favoriteIds = storage.get('favorites', []);
      if (favoriteIds.length === 0) {
        setFavoriteMovies([]);
        setLoading(false);
        return;
      }
      
      try {
        setLoading(true);
        const movies = await fetchMoviesByIds(favoriteIds);
        setFavoriteMovies(movies);
      } catch (error) {
        console.error('Error loading favorites:', error);
        setFavoriteMovies([]);
      } finally {
        setLoading(false);
      }
    };

    loadFavorites();
  }, []);

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-8">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-gray-400 transition hover:text-white"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Home
        </Link>

        <div className="mb-8 flex items-center gap-3">
          <Heart className="h-8 w-8 fill-red-500 text-red-500" />
          <h1 className="text-3xl font-bold text-white">My Favorites</h1>
          <span className="rounded-full bg-gray-800 px-3 py-1 text-sm text-gray-300">
            {favoriteMovies.length}
          </span>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          </div>
        ) : favoriteMovies.length === 0 ? (
          <div className="py-20 text-center">
            <Heart className="mx-auto mb-4 h-16 w-16 text-gray-600" />
            <p className="text-xl text-gray-400">No favorite movies yet</p>
            <Link to="/" className="mt-4 inline-block text-primary hover:underline">
              Discover movies
            </Link>
          </div>
        ) : (
          <MovieGrid movies={favoriteMovies} />
        )}
      </div>
    </div>
  );
};

export default Favorites;
