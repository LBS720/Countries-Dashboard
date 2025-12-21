/** @format */

import { makeAutoObservable } from "mobx";
import { countriesStore } from "./countriesStore";
import type { Country } from "../models/Country";
import { SortByName } from "../enums/SortByName";
import { SortByPopulation } from "../enums/SortByPopulation";
import { getViewCountries } from "../utils/getViewCountries";

export class CountriesViewStore {
  searchQuery: string = "";
  sortByName: SortByName | null = null;
  sortByPopulation: SortByPopulation | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  setSearchQuery(query: string) {
    this.searchQuery = query;
  }

  setSortByName(sortDirection: SortByName | null) {
    this.sortByName = sortDirection;
    if (sortDirection && sortDirection !== SortByName.None) {
      this.sortByPopulation = null;
    }
  }

  setSortByPopulation(sortDirection: SortByPopulation | null) {
    this.sortByPopulation = sortDirection;
    if (sortDirection && sortDirection !== SortByPopulation.None) {
      this.sortByName = null;
    }
  }

  get filteredCountries(): Country[] {
    return getViewCountries({
      countries: countriesStore.countries,
      searchQuery: this.searchQuery,
      sortByNameDirection: this.sortByName,
      sortByPopulationDirection: this.sortByPopulation,
    });
  }
}

export const countriesViewStore = new CountriesViewStore();
