/** @format */

export const NOTIFICATION_MESSAGES = {
  COUNTRIES_LOADING: "Loading countries...",
  COUNTRIES_LOADED: "Countries loaded successfully",
  COUNTRIES_LOAD_FAILED: "Failed to load countries",
  OFFLINE: "You appear to be offline",
  ONLINE: "You are back online",
  SORTED_NAME_ASC: "Sorted by name (A–Z)",
  SORTED_NAME_DESC: "Sorted by name (Z–A)",
  SORTED_NAME_CLEARED: "Sorting by name cleared",
  SORTED_POP_ASC: "Sorted by population (Low → High)",
  SORTED_POP_DESC: "Sorted by population (High → Low)",
  SORTED_POP_CLEARED: "Sorting by population cleared",
  SEARCH_RESULTS: (query: string) => `Showing results for "${query}"`,
  SEARCH_COUNT: (count: number) => `${count} countries found`,
  NO_COUNTRIES_FOUND: "No countries match your search",
};
