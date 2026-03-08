import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { MovieCard } from '../components/MovieCard';
import { useMovies } from '../context/MovieContext';

export default function SearchPage() {
  const { searchMovies } = useMovies();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      setError('Please enter a search query');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const movies = await searchMovies(query);
      setResults(movies);
      if (movies.length === 0) {
        setError('No movies found. Try a different search term.');
      }
    } catch (err) {
      setError(err.message || 'Failed to search movies');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-12 py-12">
      <h1 className="text-4xl font-bold text-white mb-8">Search Movies</h1>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="mb-12">
        <div className="relative max-w-2xl">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for movies..."
            className="w-full px-6 py-4 pr-14 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:cursor-not-allowed rounded-lg transition-colors"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Search className="w-5 h-5 text-white" />
            )}
          </button>
        </div>
      </form>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 mb-8">
          {error}
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <>
          <h2 className="text-2xl font-semibold text-white mb-6">
            Found {results.length} movie{results.length !== 1 ? 's' : ''}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {results.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </>
      )}

      {/* Empty State */}
      {!loading && !error && results.length === 0 && query && (
        <div className="text-center py-20">
          <Search className="w-16 h-16 text-white/20 mx-auto mb-4" />
          <p className="text-white/50 text-lg">Start searching to find your favorite movies</p>
        </div>
      )}
    </div>
  );
}
