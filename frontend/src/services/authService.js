import api from './api';
import { ENDPOINTS, STORAGE_KEYS } from '../config/api';

/**
 * Authentication Service - Handles user auth operations
 */

/**
 * Register a new user
 * @param {string} username - Username
 * @param {string} email - Email
 * @param {string} password - Password
 * @returns {Promise} - { access_token: string, user: User }
 */
export const register = async (username, email, password) => {
  const response = await api.post(ENDPOINTS.AUTH_REGISTER, {
    username,
    email,
    password,
  });

  // Store token and user
  if (response.data.access_token) {
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, response.data.access_token);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.data.user));
  }

  return response.data;
};

/**
 * Login user
 * @param {string} email - Email
 * @param {string} password - Password
 * @returns {Promise} - { access_token: string, user: User }
 */
export const login = async (email, password) => {
  const response = await api.post(ENDPOINTS.AUTH_LOGIN, {
    email,
    password,
  });

  // Store token and user
  if (response.data.access_token) {
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, response.data.access_token);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.data.user));
  }

  return response.data;
};

/**
 * Get current user (requires auth)
 * @returns {Promise} - { result: User }
 */
export const getCurrentUser = async () => {
  const response = await api.get(ENDPOINTS.AUTH_USER);

  // Update stored user
  if (response.data.result) {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.data.result));
  }

  return response.data;
};

/**
 * Logout user
 */
export const logout = () => {
  localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);
  window.location.href = '/login';
};

/**
 * Check if user is authenticated
 * @returns {boolean}
 */
export const isAuthenticated = () => {
  return !!localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
};

/**
 * Get stored user
 * @returns {User|null}
 */
export const getStoredUser = () => {
  const userStr = localStorage.getItem(STORAGE_KEYS.USER);
  return userStr ? JSON.parse(userStr) : null;
};
