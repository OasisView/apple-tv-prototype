/**
 * Format movie release date
 * @param {string} dateString - Date string from API
 * @returns {string} - Formatted date (e.g., "1995")
 */
export const formatDate = (dateString) => {
  if (!dateString) return '';
  try {
    const date = new Date(dateString);
    return date.getFullYear().toString();
  } catch (error) {
    return dateString;
  }
};

/**
 * Format genres from pipe-delimited string
 * @param {string} genreString - "Action|Adventure|Sci-Fi"
 * @returns {string[]} - ["Action", "Adventure", "Sci-Fi"]
 */
export const formatGenres = (genreString) => {
  if (!genreString) return [];
  return genreString.split('|').map(g => g.trim()).filter(Boolean);
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} - Truncated text with ellipsis
 */
export const truncateText = (text, maxLength = 150) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};

/**
 * Extract year from movie title
 * @param {string} title - Movie title with year (e.g., "Toy Story (1995)")
 * @returns {object} - { title: "Toy Story", year: "1995" }
 */
export const parseMovieTitle = (title) => {
  const match = title.match(/^(.+?)\s*\((\d{4})\)$/);
  if (match) {
    return {
      title: match[1].trim(),
      year: match[2],
    };
  }
  return {
    title: title,
    year: null,
  };
};

/**
 * Get movie poster URL with fallback
 * @param {string} posterUrl - Poster URL from API
 * @param {string} title - Movie title for placeholder
 * @returns {string} - Poster URL or placeholder with title
 */
export const getMoviePosterUrl = (posterUrl, title = 'Movie') => {
  if (!posterUrl || posterUrl === 'N/A' || posterUrl === 'null' || posterUrl === 'None') {
    const shortTitle = (title || 'Movie').substring(0, 15);
    const encodedTitle = encodeURIComponent(shortTitle);
    return `https://via.placeholder.com/300x450/1f1f23/9ca3af?text=${encodedTitle}`;
  }
  return posterUrl;
};
