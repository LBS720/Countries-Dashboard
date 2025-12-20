/** @format */

import { makeAutoObservable } from "mobx";
import { countriesStore } from "./countriesStore";
import type { Country } from "../models/Country";
import { SortBy } from "../enums/SortBy";
import { SortDirection } from "../enums/SortDirection";

export class CountriesViewStore {
  searchQuery: string = "";
  sortBy: SortBy = SortBy.Name;
  sortDirection: SortDirection = SortDirection.Asc;

  constructor() {
    makeAutoObservable(this);
  }

  setSearchQuery(query: string) {
    this.searchQuery = query;
  }

  setSortBy(sortBy: SortBy) {
    this.sortBy = sortBy;
  }

  setSortDirection(direction: SortDirection) {
    this.sortDirection = direction;
  }

  get filteredCountries(): Country[] {
    let filtered = countriesStore.countries;
    if (this.searchQuery) {
      const search = this.searchQuery.trim().toLowerCase();
      filtered = filtered.filter((country) =>
        country.name.common.toLowerCase().startsWith(search)
      );
    }
    return this.sortedCountries(filtered);
  }

  sortedCountries(countries: Country[]): Country[] {
    const sorted = [...countries];
    switch (this.sortBy) {
      case SortBy.Name:
        sorted.sort((a, b) => a.name.common.localeCompare(b.name.common));
        break;
      case SortBy.Population:
        sorted.sort((a, b) => a.population - b.population);
        break;
    }
    if (this.sortDirection === SortDirection.Desc) {
      sorted.reverse();
    }
    return sorted;
  }
}

export const countriesViewStore = new CountriesViewStore();
