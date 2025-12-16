import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Clock, Heart, Bookmark, Play, Calendar } from 'lucide-react';
import { fetchMovieDetails, fetchSimilarMovies } from '../api/tmdb';
import { storage } from '../utils/storage';
import MovieCard from '../components/MovieCard';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [similarMovies, setSimilarMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isInWatchlist, setIsInWatchlist] = useState(false);

  useEffect(() => {
    const loadMovie = async () => {
      try {
        setLoading(true);
        const movieData = await fetchMovieDetails(id);
        setMovie(movieData);
        
        // Load similar movies
        const similar = await fetchSimilarMovies(id);
        setSimilarMovies(similar);
      } catch (error) {
        console.error('Error loading movie:', error);
        setMovie(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadMovie();
    }

    // Load favorites and watchlist
    const favs = storage.get('favorites', []);
    const watch = storage.get('watchlist', []);
    setFavorites(favs);
    setWatchlist(watch);
    setIsFavorite(favs.includes(parseInt(id)));
    setIsInWatchlist(watch.includes(parseInt(id)));
  }, [id]);

  const toggleFavorite = () => {
    const movieId = parseInt(id);
    let updatedFavorites;
    if (isFavorite) {
      updatedFavorites = favorites.filter(f => f !== movieId);
    } else {
      updatedFavorites = [...favorites, movieId];
    }
    setFavorites(updatedFavorites);
    setIsFavorite(!isFavorite);
    storage.set('favorites', updatedFavorites);
  };

  const toggleWatchlist = () => {
    const movieId = parseInt(id);
    let updatedWatchlist;
    if (isInWatchlist) {
      updatedWatchlist = watchlist.filter(w => w !== movieId);
    } else {
      updatedWatchlist = [...watchlist, movieId];
    }
    setWatchlist(updatedWatchlist);
    setIsInWatchlist(!isInWatchlist);
    storage.set('watchlist', updatedWatchlist);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="text-xl">Loading movie...</p>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <div className="text-center">
          <p className="text-xl">Movie not found</p>
          <Link to="/" className="mt-4 text-primary hover:underline">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Back Button */}
      <div className="container mx-auto px-4 pt-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-gray-400 transition hover:text-white"
        >
          <ArrowLeft className="h-5 w-5" />
          Back
        </button>
      </div>

      {/* Movie Hero Section */}
      <div className="container mx-auto px-4 pb-12">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Poster */}
          <div className="lg:col-span-1">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-full rounded-lg shadow-2xl"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x600/1a1a1a/ffffff?text=No+Image';
              }}
            />
          </div>

          {/* Details */}
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h1 className="mb-2 text-4xl font-bold">{movie.title}</h1>
                <div className="mb-4 flex flex-wrap items-center gap-4 text-gray-400">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-5 w-5" />
                    <span>{movie.year}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{movie.rating}/10</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-5 w-5" />
                    <span>{movie.duration}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={toggleFavorite}
                  className={`rounded-lg p-3 transition ${
                    isFavorite
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  <Heart className={`h-6 w-6 ${isFavorite ? 'fill-current' : ''}`} />
                </button>
                <button
                  onClick={toggleWatchlist}
                  className={`rounded-lg p-3 transition ${
                    isInWatchlist
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  <Bookmark className={`h-6 w-6 ${isInWatchlist ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* Genres */}
            {movie.genre.length > 0 && (
              <div className="mb-6 flex flex-wrap gap-2">
                {movie.genre.map((g) => (
                  <span
                    key={g}
                    className="rounded-full bg-gray-800 px-4 py-1 text-sm text-gray-300"
                  >
                    {g}
                  </span>
                ))}
              </div>
            )}

            {/* Plot */}
            <div className="mb-6">
              <h3 className="mb-2 text-xl font-semibold">Overview</h3>
              <p className="text-gray-300 leading-relaxed">{movie.plot}</p>
            </div>

            {/* Director & Cast */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2">
              {movie.director && (
                <div>
                  <h4 className="mb-2 text-sm font-semibold text-gray-400">Director</h4>
                  <p className="text-white">{movie.director}</p>
                </div>
              )}
              {movie.cast.length > 0 && (
                <div>
                  <h4 className="mb-2 text-sm font-semibold text-gray-400">Cast</h4>
                  <p className="text-white">{movie.cast.join(', ')}</p>
                </div>
              )}
            </div>

            {/* Watch Options */}
            <div className="space-y-4">
              {movie.trailer && (
                <a
                  href={movie.trailer}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary/90"
                >
                  <Play className="h-5 w-5" />
                  Watch Trailer
                </a>
              )}

              {/* Streaming Options */}
              {movie.streamingLinks && (
                <div className="space-y-3">
                  {movie.streamingLinks.flatrate && movie.streamingLinks.flatrate.length > 0 && (
                    <div>
                      <h4 className="mb-2 text-sm font-semibold text-gray-400">Stream on:</h4>
                      <div className="flex flex-wrap gap-2">
                        {movie.streamingLinks.flatrate.map((provider) => (
                          <a
                            key={provider.provider_id}
                            href={`https://www.justwatch.com/us/movie/${movie.title.toLowerCase().replace(/\s+/g, '-')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 rounded-lg bg-gray-800 px-4 py-2 text-sm text-white transition hover:bg-gray-700"
                          >
                            {provider.logo_path && (
                              <img
                                src={`https://image.tmdb.org/t/p/w45${provider.logo_path}`}
                                alt={provider.provider_name}
                                className="h-6 w-6 rounded"
                              />
                            )}
                            <span>{provider.provider_name}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {(movie.streamingLinks.rent && movie.streamingLinks.rent.length > 0) ||
                   (movie.streamingLinks.buy && movie.streamingLinks.buy.length > 0) && (
                    <div>
                      <h4 className="mb-2 text-sm font-semibold text-gray-400">Rent or Buy:</h4>
                      <div className="flex flex-wrap gap-2">
                        {[...(movie.streamingLinks.rent || []), ...(movie.streamingLinks.buy || [])]
                          .slice(0, 4)
                          .map((provider) => (
                            <a
                              key={provider.provider_id}
                              href={`https://www.justwatch.com/us/movie/${movie.title.toLowerCase().replace(/\s+/g, '-')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 rounded-lg bg-gray-800 px-4 py-2 text-sm text-white transition hover:bg-gray-700"
                            >
                              {provider.logo_path && (
                                <img
                                  src={`https://image.tmdb.org/t/p/w45${provider.logo_path}`}
                                  alt={provider.provider_name}
                                  className="h-6 w-6 rounded"
                                />
                              )}
                              <span>{provider.provider_name}</span>
                            </a>
                          ))}
                      </div>
                    </div>
                  )}

                  {(!movie.streamingLinks.flatrate || movie.streamingLinks.flatrate.length === 0) &&
                   (!movie.streamingLinks.rent || movie.streamingLinks.rent.length === 0) &&
                   (!movie.streamingLinks.buy || movie.streamingLinks.buy.length === 0) && (
                    <div className="rounded-lg bg-gray-800 p-4">
                      <p className="text-sm text-gray-400">
                        Check{' '}
                        <a
                          href={`https://www.justwatch.com/us/search?q=${encodeURIComponent(movie.title)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          JustWatch
                        </a>{' '}
                        to see where this movie is available to stream or rent.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Similar Movies */}
        {similarMovies.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-6 text-2xl font-bold">Similar Movies</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {similarMovies.map((m) => (
                <MovieCard key={m.id} movie={m} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetail;
