/**
 * Capitalizes the first letter of a string
 * @param {string} str 
 * @returns {string}
 */
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Formats a slug back to a human-readable title
 * @param {string} slug 
 * @returns {string}
 */
export const slugToTitle = (slug) => {
  if (!slug) return '';
  return slug
    .split('-')
    .map(word => capitalize(word))
    .join(' ');
};
