import { createContext, useState, useContext, useEffect } from 'react';
import * as movieService from '../services/movieService';
import * as recommendService from '../services/recommendService';
import { STORAGE_KEYS, ML_MODELS } from '../config/api';

const MovieContext = createContext(null);

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [selectedMovies, setSelectedMovies] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [selectedModel, setSelectedModel] = useState(ML_MODELS.EASE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load selected model from storage
  useEffect(() => {
    const storedModel = localStorage.getItem(STORAGE_KEYS.SELECTED_MODEL);
    if (storedModel && Object.values(ML_MODELS).includes(storedModel)) {
      setSelectedModel(storedModel);
    }
  }, []);

  // Save selected model to storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SELECTED_MODEL, selectedModel);
  }, [selectedModel]);

  // Fetch trending movies on mount
  useEffect(() => {
    fetchTrending();
    fetchAllMovies();
  }, []);

  const fetchAllMovies = async (page = 1, perPage = 100) => {
    try {
      setLoading(true);
      setError(null);
      const data = await movieService.getMovies(page, perPage);
      setMovies(data.result || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch movies');
      console.error('Error fetching movies:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchTrending = async () => {
    try {
      const data = await movieService.getTrending();
      setTrendingMovies(data.result || []);
    } catch (err) {
      console.error('Error fetching trending movies:', err);
    }
  };

  const searchMovies = async (query, genre = null) => {
    try {
      setLoading(true);
      setError(null);
      const data = await movieService.searchMovies(query, genre);
      return data.result || [];
    } catch (err) {
      setError(err.message || 'Failed to search movies');
      console.error('Error searching movies:', err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const toggleMovieSelection = (movie) => {
    setSelectedMovies((prev) => {
      const isSelected = prev.find((m) => m.id === movie.id);
      if (isSelected) {
        setRecommendations([]);
        return prev.filter((m) => m.id !== movie.id);
      } else {
        return [...prev, movie];
      }
    });
  };

  const clearSelectedMovies = () => {
    setSelectedMovies([]);
    setRecommendations([]);
  };

  const fetchRecommendations = async () => {
    if (selectedMovies.length === 0) {
      setError('Please select at least one movie');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const movieIds = selectedMovies.map((m) => m.id);
      const data = await recommendService.getRecommendations(movieIds, selectedModel);
      setRecommendations(data.result || []);
      return data.result || [];
    } catch (err) {
      setError(err.message || 'Failed to get recommendations');
      console.error('Error fetching recommendations:', err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const value = {
    movies,
    trendingMovies,
    selectedMovies,
    recommendations,
    selectedModel,
    loading,
    error,
    setSelectedModel,
    fetchAllMovies,
    fetchTrending,
    searchMovies,
    toggleMovieSelection,
    clearSelectedMovies,
    fetchRecommendations,
  };

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
};

export const useMovies = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error('useMovies must be used within MovieProvider');
  }
  return context;
};
