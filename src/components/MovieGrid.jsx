import MovieCard from './MovieCard';

const MovieGrid = ({ movies, loading = false }) => {
  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="mb-2 text-2xl font-semibold text-gray-300">No movies found</p>
        <p className="text-gray-500">Try searching with different keywords or browse categories</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieGrid;

