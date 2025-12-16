const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

// Map TMDB movie result to your app format (for lists)
const mapMovie = (m) => ({
  id: m.id,
  title: m.title,
  year: m.release_date ? m.release_date.slice(0, 4) : '—',
  rating: m.vote_average ? m.vote_average.toFixed(1) : '—',
  poster: m.poster_path
    ? `${IMAGE_BASE}${m.poster_path}`
    : 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=No+Image',
  plot: m.overview || 'No overview available.',
  genre: m.genre_ids ? [] : (m.genres || []).map(g => g.name),
  director: '',
  cast: [],
  duration: m.runtime ? `${m.runtime} min` : '—',
  trailer: ''
});

// Popular movies
export async function fetchPopularMovies(page = 1) {
  const res = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`
  );
  if (!res.ok) throw new Error('Failed to load popular movies');
  const data = await res.json();
  return data.results.map(mapMovie);
}

// Search movies
export async function searchMoviesApi(query, page = 1) {
  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(
      query
    )}&page=${page}&include_adult=false`
  );
  if (!res.ok) throw new Error('Failed to search movies');
  const data = await res.json();
  return data.results.map(mapMovie);
}

// Get movie details by ID (full details with credits, videos, etc.)
export async function fetchMovieDetails(movieId) {
  // Fetch movie details, credits, videos, and watch providers in parallel
  const [detailsRes, creditsRes, videosRes, watchProvidersRes] = await Promise.all([
    fetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=en-US`),
    fetch(`${BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}&language=en-US`),
    fetch(`${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}&language=en-US`),
    fetch(`${BASE_URL}/movie/${movieId}/watch/providers?api_key=${API_KEY}`).catch(() => null)
  ]);

  if (!detailsRes.ok) throw new Error('Failed to load movie details');

  const details = await detailsRes.json();
  const credits = await creditsRes.json();
  const videos = await videosRes.json();
  const watchProviders = watchProvidersRes ? await watchProvidersRes.json() : null;

  // Find director
  const director = credits.crew?.find(person => person.job === 'Director')?.name || 'Unknown';

  // Get top 5 cast members
  const cast = credits.cast?.slice(0, 5).map(actor => actor.name) || [];

  // Find trailer (prefer YouTube)
  const trailer = videos.results?.find(video => 
    video.type === 'Trailer' && video.site === 'YouTube'
  )?.key || videos.results?.[0]?.key || '';

  // Get streaming providers (US region)
  const providers = watchProviders?.results?.US || {};
  const streamingLinks = {
    flatrate: providers.flatrate || [], // Netflix, Prime, etc.
    rent: providers.rent || [],         // Rent options
    buy: providers.buy || []            // Buy options
  };

  return {
    id: details.id,
    title: details.title,
    year: details.release_date ? details.release_date.slice(0, 4) : '—',
    rating: details.vote_average ? details.vote_average.toFixed(1) : '—',
    poster: details.poster_path
      ? `${IMAGE_BASE}${details.poster_path}`
      : 'https://via.placeholder.com/400x600/1a1a1a/ffffff?text=No+Image',
    plot: details.overview || 'No overview available.',
    genre: details.genres?.map(g => g.name) || [],
    director: director,
    cast: cast,
    duration: details.runtime ? `${details.runtime} min` : '—',
    trailer: trailer ? `https://www.youtube.com/watch?v=${trailer}` : '',
    streamingLinks: streamingLinks
  };
}

// Get similar movies
export async function fetchSimilarMovies(movieId, limit = 4) {
  const res = await fetch(
    `${BASE_URL}/movie/${movieId}/similar?api_key=${API_KEY}&language=en-US&page=1`
  );
  if (!res.ok) throw new Error('Failed to load similar movies');
  const data = await res.json();
  return data.results.slice(0, limit).map(mapMovie);
}

// Get multiple movies by IDs (for favorites/watchlist)
export async function fetchMoviesByIds(ids) {
  const promises = ids.map(id => 
    fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`)
      .then(res => res.ok ? res.json() : null)
      .catch(() => null)
  );
  const results = await Promise.all(promises);
  return results.filter(Boolean).map(mapMovie);
}