/** @format */

import type { Country } from "../models/Country";
import { SortByName } from "../enums/SortByName";
import { SortByPopulation } from "../enums/SortByPopulation";
import { filterCountries } from "./filterCountries";
import { sortByName } from "./sortByName";
import { sortByPopulation } from "./sortByPopulation";

interface GetViewCountriesParams {
  countries: Country[];
  searchQuery: string;
  sortByNameDirection: SortByName | null;
  sortByPopulationDirection: SortByPopulation | null;
}

export function getViewCountries({
  countries,
  searchQuery,
  sortByNameDirection,
  sortByPopulationDirection,
}: GetViewCountriesParams): Country[] {
  const filtered = filterCountries(countries, searchQuery);
  if (!sortByNameDirection && !sortByPopulationDirection) {
    return filtered;
  }
  const sorted = [...filtered];
  if (sortByNameDirection && sortByNameDirection !== SortByName.None) {
    sorted.sort((a, b) => sortByName(a, b, sortByNameDirection));
  } else if (
    sortByPopulationDirection &&
    sortByPopulationDirection !== SortByPopulation.None
  ) {
    sorted.sort((a, b) => sortByPopulation(a, b, sortByPopulationDirection));
  }
  return sorted;
}
