import { useState, useEffect } from 'react';
import { Play, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useMovies } from '../context/MovieContext';
import { getMoviePosterUrl, parseMovieTitle, truncateText } from '../utils/formatters';

export function FeaturedCarousel() {
  const { trendingMovies } = useMovies();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate every 5 seconds
  useEffect(() => {
    if (trendingMovies.length === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % trendingMovies.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [trendingMovies.length]);

  if (trendingMovies.length === 0) {
    return (
      <div className="relative h-[85vh] overflow-hidden bg-gradient-to-b from-zinc-900 to-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white/50 mb-4">Loading...</h1>
        </div>
      </div>
    );
  }

  const currentMovie = trendingMovies[currentIndex];
  const { title: displayTitle, year } = parseMovieTitle(currentMovie.title);
  const posterUrl = getMoviePosterUrl(currentMovie.poster, displayTitle);

  // Generate description from genres
  const description = currentMovie.genre
    ? `Experience this ${year || 'classic'} ${currentMovie.genre.split('|').join(', ')} masterpiece.`
    : 'A captivating cinematic experience.';

  return (
    <div className="relative h-[85vh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentMovie.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={posterUrl}
              alt={displayTitle}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div className="absolute bottom-32 left-12 max-w-2xl">
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-6xl font-bold text-white mb-6"
            >
              {displayTitle}
            </motion.h1>
            {year && (
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25 }}
                className="text-xl text-white/80 mb-4"
              >
                {year}
              </motion.p>
            )}
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-lg text-white/90 mb-8 leading-relaxed"
            >
              {truncateText(description, 200)}
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-4"
            >
              <button
                onClick={() => window.location.href = `/movie/${currentMovie.id}`}
                className="px-8 py-3 bg-white text-black rounded-lg font-semibold flex items-center gap-2 hover:bg-white/90 transition-colors"
              >
                <Play className="w-5 h-5 fill-current" />
                Play
              </button>
              <button
                onClick={() => window.location.href = `/movie/${currentMovie.id}`}
                className="px-8 py-3 bg-white/20 backdrop-blur-sm text-white rounded-lg font-semibold flex items-center gap-2 hover:bg-white/30 transition-colors"
              >
                <Info className="w-5 h-5" />
                More Info
              </button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Pagination Dots */}
      <div className="absolute bottom-16 left-0 right-0 flex justify-center gap-2">
        {trendingMovies.slice(0, 5).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-1.5 rounded-full transition-all ${
              index === currentIndex ? 'w-12 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
