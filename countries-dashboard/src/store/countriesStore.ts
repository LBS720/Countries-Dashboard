/** @format */

import { makeAutoObservable } from "mobx";
import type { Country } from "../models/Country";

export class CountriesStore {
  countries: Country[] = [];
  isLoading: boolean = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  setCountries(countries: Country[]) {
    this.countries = countries;
  }

  setLoading(loading: boolean) {
    this.isLoading = loading;
  }

  setError(error: string | null) {
    this.error = error;
  }

  loadCountriesFromData(data: Country[]) {
    this.setLoading(true);
    try {
      this.setCountries(data);
      this.setError(null);
    } catch (e) {
      console.error("Failed to load countries:", e);
    }
  }
}

export const countriesStore = new CountriesStore();
