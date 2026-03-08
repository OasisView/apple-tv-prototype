import api from './api';
import { ENDPOINTS } from '../config/api';

/**
 * Recommendation Service - ML-powered movie recommendations
 */

/**
 * Get movie recommendations based on selected movies
 * @param {number[]} movieIds - Array of movie IDs
 * @param {string} model - ML model to use (EASE, ItemKNN, NeuralMF, DeepFM)
 * @returns {Promise} - { result: Movie[], model: string }
 */
export const getRecommendations = async (movieIds, model = 'EASE') => {
  const response = await api.post(ENDPOINTS.RECOMMEND, {
    context: movieIds,
    model: model,
  });
  return response.data;
};

/**
 * Helper: Validate movie IDs before sending to API
 * @param {number[]} movieIds
 * @returns {boolean}
 */
export const validateMovieIds = (movieIds) => {
  if (!Array.isArray(movieIds) || movieIds.length === 0) {
    return false;
  }
  return movieIds.every(id => typeof id === 'number' && id > 0);
};
