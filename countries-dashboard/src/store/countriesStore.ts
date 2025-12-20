/** @format */

import { makeAutoObservable } from "mobx";
import type { Country } from "../models/Country";
import { fetchCountries } from "../api/countriesApi";

export class CountriesStore {
  countries: Country[] = [];
  isLoading: boolean = false;
  error: string | null = null;
  loaded: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }

  setCountries(countries: Country[]) {
    this.countries = countries;
    this.loaded = true;
  }

  setLoading(loading: boolean) {
    this.isLoading = loading;
  }

  setError(error: string | null) {
    this.error = error;
  }

  async loadCountries(data?: Country[]) {
    if (this.isLoading || this.loaded) {
      return;
    }
    this.setLoading(true);
    if (data) {
      this.setCountries(data);
      this.setError(null);
      this.setLoading(false);
      return;
    }
    try {
      const countries = await fetchCountries();
      this.setCountries(countries);
      this.setError(null);
    } catch (error) {
      this.setError("Failed to load countries" + error);
    } finally {
      this.setLoading(false);
    }
  }
}

export const countriesStore = new CountriesStore();
