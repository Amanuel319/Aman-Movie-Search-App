import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieGrid from '../components/MovieGrid';
import SearchBar from '../components/SearchBar';
import { searchMoviesApi } from '../api/tmdb';

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const performSearch = async () => {
      if (!query.trim()) {
        setMovies([]);
        return;
      }

      try {
        setLoading(true);
        const results = await searchMoviesApi(query);
        setMovies(results);
      } catch (error) {
        console.error('Error searching movies:', error);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [query]);

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="mb-4 text-3xl font-bold text-white">Search Movies</h1>
          <SearchBar initialValue={query} />
        </div>

        {query && (
          <div className="mb-4">
            <p className="text-gray-400">
              Found {movies.length} result{movies.length !== 1 ? 's' : ''} for "{query}"
            </p>
          </div>
        )}

        <MovieGrid movies={movies} loading={loading} />
      </div>
    </div>
  );
};

export default Search;
