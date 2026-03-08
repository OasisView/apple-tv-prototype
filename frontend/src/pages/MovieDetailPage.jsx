import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Plus, Check } from 'lucide-react';
import * as movieService from '../services/movieService';
import { useMovies } from '../context/MovieContext';
import { parseMovieTitle, formatGenres } from '../utils/formatters';

export default function MovieDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedMovies, toggleMovieSelection } = useMovies();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        const data = await movieService.getMovieById(id);
        setMovie(data.result);
      } catch (err) {
        setError(err.message || 'Failed to load movie');
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <div className="text-red-400 text-xl mb-4">{error || 'Movie not found'}</div>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const { title: displayTitle, year } = parseMovieTitle(movie.title);
  const genres = formatGenres(movie.genre);
  const posterUrl = movieService.getMoviePosterUrl(movie.poster);
  const isSelected = selectedMovies.some(m => m.id === movie.id);

  return (
    <div className="min-h-screen pb-20">
      {/* Back Button */}
      <div className="px-12 py-6">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>
      </div>

      {/* Movie Details */}
      <div className="px-12">
        <div className="flex gap-12">
          {/* Poster */}
          <div className="flex-none w-96">
            <img
              src={posterUrl}
              alt={displayTitle}
              className="w-full rounded-lg shadow-2xl"
            />
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-5xl font-bold text-white mb-4">{displayTitle}</h1>

            {year && (
              <div className="text-xl text-white/70 mb-6">{year}</div>
            )}

            {genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {genres.map((genre) => (
                  <span
                    key={genre}
                    className="px-4 py-2 bg-white/10 rounded-full text-white/80 text-sm"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            )}

            <div className="flex items-center gap-4 mb-8">
              <button className="px-8 py-4 bg-white text-black rounded-lg font-semibold flex items-center gap-2 hover:bg-white/90 transition-colors text-lg">
                <Play className="w-6 h-6 fill-current" />
                Play Movie
              </button>
              <button
                onClick={() => toggleMovieSelection(movie)}
                className={`px-8 py-4 rounded-lg font-semibold flex items-center gap-2 transition-colors text-lg ${
                  isSelected
                    ? 'bg-purple-600 text-white hover:bg-purple-700'
                    : 'bg-white/20 backdrop-blur-sm text-white hover:bg-white/30'
                }`}
              >
                {isSelected ? (
                  <>
                    <Check className="w-6 h-6" />
                    Selected
                  </>
                ) : (
                  <>
                    <Plus className="w-6 h-6" />
                    Add to Selection
                  </>
                )}
              </button>
            </div>

            {movie.imdb_url && (
              <div className="mt-8">
                <a
                  href={movie.imdb_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 underline"
                >
                  View on IMDb
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
