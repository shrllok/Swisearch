/**
 * keyword distributor
 * to add feat: add new in DISPATCHER
 */

importScripts("search-engines.js");

/**
 * portable extendable
 */
const DISPATCHER = {
  g: (query) => google(query),
  // add new keyword
};

chrome.omnibox.onInputStarted.addListener(() => {
  chrome.omnibox.setDefaultSuggestion({
    description: "Type content and return to search",
  });
});

chrome.omnibox.onInputChanged.addListener(async (text, suggest) => {
  const suggestions = await fetchGoogleSuggest(text);
  suggest(suggestions.map((s) => ({ content: s, description: s })));
});

chrome.omnibox.onInputEntered.addListener((text, disposition) => {
  const handler = Object.values(DISPATCHER)[0];
  const url = handler(text.trim());

  chrome.tabs.create({ url });
});
