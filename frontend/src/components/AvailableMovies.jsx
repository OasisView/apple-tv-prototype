import { useEffect } from 'react';
import { MovieCard } from './MovieCard';
import { useMovies } from '../context/MovieContext';

export function AvailableMovies() {
  const { movies, loading, error } = useMovies();

  if (loading && movies.length === 0) {
    return (
      <section className="py-12">
        <h2 className="text-3xl font-semibold text-white mb-6 px-12">Available Movies</h2>
        <div className="px-12">
          <div className="text-white/50 text-center py-12">Loading movies...</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-12">
        <h2 className="text-3xl font-semibold text-white mb-6 px-12">Available Movies</h2>
        <div className="px-12">
          <div className="text-red-400 text-center py-12">Error: {error}</div>
        </div>
      </section>
    );
  }

  if (movies.length === 0) {
    return (
      <section className="py-12">
        <h2 className="text-3xl font-semibold text-white mb-6 px-12">Available Movies</h2>
        <div className="px-12">
          <div className="text-white/50 text-center py-12">No movies found</div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12">
      <h2 className="text-3xl font-semibold text-white mb-6 px-12">Available Movies</h2>
      <div className="px-12 overflow-x-auto scrollbar-hide">
        <div className="flex gap-4 pb-4">
          {movies.slice(0, 20).map((movie) => (
            <div key={movie.id} className="flex-none w-56">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
