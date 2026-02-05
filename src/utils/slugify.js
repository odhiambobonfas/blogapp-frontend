/**
 * Convert a string to URL-friendly slug
 * @param {string} text - Text to convert to slug
 * @returns {string} - URL-friendly slug
 */
export function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')           // Replace spaces with -
    .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
    .replace(/\-\-+/g, '-')         // Replace multiple - with single -
    .replace(/^-+/, '')             // Trim - from start of text
    .replace(/-+$/, '');            // Trim - from end of text
}

/**
 * Generate a unique slug with timestamp
 * @param {string} title - Post title
 * @returns {string} - Unique slug with timestamp
 */
export function generateUniqueSlug(title) {
  const baseSlug = slugify(title);
  const timestamp = Date.now().toString(36); // Convert timestamp to base36 for shorter string
  return `${baseSlug}-${timestamp}`;
}
