/**
 * search engine URL generator
 * add any function for new search engine
 */

/**
 * Google Search
 * @param {string} query
 * @returns {string}
 */
function google(query) {
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}

/**
 * Example engine
 */
/**
 * function cnbing(query) {
 *   return `https://cn.bing.com/search?q=${encodeURIComponent(query)}`;
 * }
 */