/** @format */

import { makeAutoObservable } from "mobx";
import { countriesStore } from "./countriesStore";
import type { Country } from "../models/Country";
import { SortByName } from "../enums/SortByName";
import { SortByPopulation } from "../enums/SortByPopulation";

export class CountriesViewStore {
  searchQuery: string = "";
  sortByName: SortByName = SortByName.None;
  sortByPopulation: SortByPopulation = SortByPopulation.None;

  constructor() {
    makeAutoObservable(this);
  }

  setSearchQuery(query: string) {
    this.searchQuery = query;
  }

  setSortByName(sortBy: SortByName) {
    this.sortByName = sortBy;
  }

  setSortByPopulation(sortBy: SortByPopulation) {
    this.sortByPopulation = sortBy;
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
    switch (this.sortByName) {
      case SortByName.Asc:
        sorted.sort((a, b) => a.name.common.localeCompare(b.name.common));
        break;
      case SortByName.Desc:
        sorted.sort((a, b) => b.name.common.localeCompare(a.name.common));
        break;
      case SortByName.None:
      default:
        break;
    }
    switch (this.sortByPopulation) {
      case SortByPopulation.Asc:
        sorted.sort((a, b) => a.population - b.population);
        break;
      case SortByPopulation.Desc:
        sorted.sort((a, b) => b.population - a.population);
        break;
      case SortByPopulation.None:
      default:
        break;
    }
    return sorted;
  }
}

export const countriesViewStore = new CountriesViewStore();
