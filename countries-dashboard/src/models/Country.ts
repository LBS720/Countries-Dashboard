/** @format */

import type { CountryFlags } from "./CountryFlag";
import type { CountryName } from "./CountryName";

export interface Country {
  name: CountryName;
  flags: CountryFlags;
  capital?: string[];
  population: number;
}
