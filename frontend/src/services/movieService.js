import api from './api';
import { ENDPOINTS } from '../config/api';

/**
 * Movie Service - Handles all movie-related API calls
 */

/**
 * Get all movies with pagination
 * @param {number} page - Page number (default: 1)
 * @param {number} perPage - Items per page (default: 50)
 * @returns {Promise} - { result: Movie[], pagination: { page, per_page, total, pages } }
 */
export const getMovies = async (page = 1, perPage = 50) => {
  const response = await api.get(ENDPOINTS.MOVIES, {
    params: { page, per_page: perPage },
  });
  return response.data;
};

/**
 * Search movies by title or genre
 * @param {string} query - Search query
 * @param {string} genre - Genre filter (optional)
 * @returns {Promise} - { result: Movie[], count: number }
 */
export const searchMovies = async (query, genre = null) => {
  const params = { q: query };
  if (genre) params.genre = genre;

  const response = await api.get(ENDPOINTS.MOVIE_SEARCH, { params });
  return response.data;
};

/**
 * Get movie by ID
 * @param {number} id - Movie ID
 * @returns {Promise} - { result: Movie }
 */
export const getMovieById = async (id) => {
  const response = await api.get(ENDPOINTS.MOVIE_BY_ID(id));
  return response.data;
};

/**
 * Get enhanced movie details (with cast, crew, ratings)
 * @param {number} id - Movie ID
 * @returns {Promise} - { result: MovieDetails }
 */
export const getMovieDetails = async (id) => {
  const response = await api.get(ENDPOINTS.MOVIE_DETAILS(id));
  return response.data;
};

/**
 * Get trending movies
 * @returns {Promise} - { result: Movie[] }
 */
export const getTrending = async () => {
  const response = await api.get(ENDPOINTS.TRENDING);
  return response.data;
};

/**
 * Helper: Format movie poster URL
 * @param {string} posterPath - Poster path from API
 * @returns {string} - Full poster URL or placeholder
 */
export const getMoviePosterUrl = (posterPath) => {
  if (!posterPath) {
    return 'https://via.placeholder.com/500x750?text=No+Poster';
  }
  return posterPath;
};

/**
 * Helper: Parse genres from pipe-delimited string
 * @param {string} genreString - "Action|Adventure|Sci-Fi"
 * @returns {string[]} - ["Action", "Adventure", "Sci-Fi"]
 */
export const parseGenres = (genreString) => {
  if (!genreString) return [];
  return genreString.split('|').map(g => g.trim());
};
