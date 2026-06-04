/**
 * Google Suggest API
 * DEPRECATED
 */

const SUGGEST_URL = "https://suggestqueries.google.com/complete/search?client=chrome&q=";

/**
 * Get Google search suggestion
 * @param {string} query
 * @returns {Promise<string[]>}
 */
async function fetchGoogleSuggest(query) {
  if (!query.trim()) return [];

  try {
    const resp = await fetch(SUGGEST_URL + encodeURIComponent(query));
    const data = await resp.json();
    return Array.isArray(data) && data.length > 1 ? data[1] : [];
  } catch {
    return [];
  }
}
