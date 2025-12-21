/** @format */

import type { Country } from "../models/Country";
import { SortByPopulation } from "../enums/SortByPopulation";

export function sortByPopulation(
  countryA: Country,
  countryB: Country,
  direction: SortByPopulation | null
): number {
  if (!direction) return 0;
  const compareResult = countryA.population - countryB.population;
  return direction === SortByPopulation.Asc ? compareResult : -compareResult;
}
