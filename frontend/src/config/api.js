// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5555';
export const ML_API_URL = import.meta.env.VITE_ML_API_URL || 'http://localhost:8000';

// API Endpoints
export const ENDPOINTS = {
  // Movies
  MOVIES: '/api/movies',
  MOVIE_SEARCH: '/api/movies/search',
  MOVIE_BY_ID: (id) => `/api/movies/${id}`,
  MOVIE_DETAILS: (id) => `/api/movies/${id}/details`,
  TRENDING: '/api/trending',

  // Authentication
  AUTH_REGISTER: '/api/auth/register',
  AUTH_LOGIN: '/api/auth/login',
  AUTH_USER: '/api/auth/user',

  // Recommendations
  RECOMMEND: '/recommend',
};

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER: 'user',
  SELECTED_MODEL: 'selectedModel',
};

// ML Models
export const ML_MODELS = {
  EASE: 'EASE',
  ITEM_KNN: 'ItemKNN',
  NEURAL_MF: 'NeuralMF',
  DEEP_FM: 'DeepFM',
};
