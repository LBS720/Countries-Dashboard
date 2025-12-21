/** @format */

import type { Country } from "../models/Country";

export function filterCountries(
  countries: Country[],
  searchQuery: string
): Country[] {
  if (!searchQuery) return countries;
  const search = searchQuery.trim().toLowerCase();
  return countries.filter((country) =>
    country.name.common.toLowerCase().startsWith(search)
  );
}
