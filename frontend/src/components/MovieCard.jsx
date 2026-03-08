import { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Plus, Check } from 'lucide-react';
import { getMoviePosterUrl, parseMovieTitle } from '../utils/formatters';
import { useMovies } from '../context/MovieContext';

export function MovieCard({ movie }) {
  const [isHovered, setIsHovered] = useState(false);
  const { selectedMovies, toggleMovieSelection } = useMovies();

  const { title: displayTitle, year } = parseMovieTitle(movie.title);
  const posterUrl = getMoviePosterUrl(movie.poster, displayTitle);
  const isSelected = selectedMovies.some(m => m.id === movie.id);

  const handleSelect = (e) => {
    e.stopPropagation();
    toggleMovieSelection(movie);
  };

  return (
    <motion.div
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group cursor-pointer"
      whileHover={{ scale: 1.05, zIndex: 10 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-zinc-800">
        <img
          src={posterUrl}
          alt={displayTitle}
          className="w-full h-full object-cover"
        />

        {/* Always-visible selection button */}
        <button
          onClick={handleSelect}
          className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center z-20 transition-colors ${
            isSelected
              ? 'bg-purple-600 text-white'
              : 'bg-black/60 text-white hover:bg-black/80'
          }`}
        >
          {isSelected ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </button>

        {/* Hover Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"
        >
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="text-white font-semibold mb-1 line-clamp-2">{displayTitle}</h3>
            {year && (
              <div className="text-xs text-white/70 mb-3">
                <span>{year}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <button
                className="flex-1 px-3 py-2 bg-white text-black rounded-md font-semibold flex items-center justify-center gap-1.5 hover:bg-white/90 transition-colors text-sm"
                onClick={() => window.location.href = `/movie/${movie.id}`}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Play
              </button>
              <button
                onClick={handleSelect}
                className={`p-2 rounded-md transition-colors ${
                  isSelected
                    ? 'bg-purple-600 text-white hover:bg-purple-700'
                    : 'bg-white/20 backdrop-blur-sm text-white hover:bg-white/30'
                }`}
              >
                {isSelected ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
