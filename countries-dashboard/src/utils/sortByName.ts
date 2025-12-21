/** @format */

import type { Country } from "../models/Country";
import { SortByName } from "../enums/SortByName";

export function sortByName(
  countryA: Country,
  countryB: Country,
  direction: SortByName | null
): number {
  if (!direction) return 0;
  const compareResult = countryA.name.common.localeCompare(
    countryB.name.common
  );
  return direction === SortByName.Asc ? compareResult : -compareResult;
}
