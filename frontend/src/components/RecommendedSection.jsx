import { Plus, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { MovieCard } from './MovieCard';
import { useMovies } from '../context/MovieContext';

export function RecommendedSection() {
  const { selectedMovies, recommendations, fetchRecommendations, loading, selectedModel } = useMovies();

  const handleGetRecommendations = async () => {
    await fetchRecommendations();
  };

  if (recommendations.length > 0) {
    return (
      <section className="py-12">
        <div className="flex items-center gap-3 mb-6 px-12">
          <h2 className="text-3xl font-semibold text-white">Recommendations</h2>
          <div className="flex items-center gap-2 px-4 py-1.5 bg-purple-600/20 rounded-full">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-400">Powered by {selectedModel}</span>
          </div>
        </div>
        <div className="px-12 overflow-x-auto scrollbar-hide">
          <div className="flex gap-4 pb-4">
            {recommendations.map((movie) => (
              <div key={movie.id} className="flex-none w-56">
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12">
      <h2 className="text-3xl font-semibold text-white mb-6 px-12">Recommendations</h2>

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
              No Recommendations Yet
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-base text-white/40 max-w-md mb-6"
            >
              {selectedMovies.length === 0
                ? 'Select movies and click RECOMMEND to get personalized recommendations'
                : `You have ${selectedMovies.length} movie${selectedMovies.length > 1 ? 's' : ''} selected. Click the button below to get recommendations!`}
            </motion.p>

            {selectedMovies.length > 0 && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                onClick={handleGetRecommendations}
                disabled={loading}
                className="px-8 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:cursor-not-allowed text-white rounded-lg font-semibold flex items-center gap-2 transition-colors"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Getting Recommendations...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Get Recommendations
                  </>
                )}
              </motion.button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
