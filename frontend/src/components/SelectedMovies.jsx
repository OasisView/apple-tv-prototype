import { Heart, Plus, X } from 'lucide-react';
import { motion } from 'motion/react';
import { MovieCard } from './MovieCard';
import { useMovies } from '../context/MovieContext';

export function SelectedMovies() {
  const { selectedMovies, clearSelectedMovies } = useMovies();
  const selectedCount = selectedMovies.length;

  return (
    <section className="py-12">
      <div className="flex items-center gap-3 mb-6 px-12">
        <h2 className="text-3xl font-semibold text-white">Selected Movies</h2>
        <div className="flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-full">
          <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />
          <span className="text-sm text-white/70">{selectedCount} selected</span>
        </div>
        {selectedCount > 0 && (
          <button
            onClick={clearSelectedMovies}
            className="ml-auto px-4 py-1.5 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-full text-sm font-medium transition-colors flex items-center gap-2"
          >
            <X className="w-4 h-4" />
            Clear All
          </button>
        )}
      </div>

      {selectedMovies.length === 0 ? (
        <div className="px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative rounded-2xl overflow-hidden h-[336px] bg-gradient-to-br from-zinc-900/60 to-zinc-800/60 backdrop-blur-sm border border-white/10"
          >
            <div className="relative h-full flex flex-col items-center justify-center text-center px-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4"
              >
                <Plus className="w-10 h-10 text-white/30" />
              </motion.div>

              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-semibold text-white/50 mb-2"
              >
                No Movies Selected
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-base text-white/40 max-w-md"
              >
                Click the + button on movies to add them here
              </motion.p>
            </div>
          </motion.div>
        </div>
      ) : (
        <div className="px-12 overflow-x-auto scrollbar-hide">
          <div className="flex gap-4 pb-4">
            {selectedMovies.map((movie) => (
              <div key={movie.id} className="flex-none w-56">
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
