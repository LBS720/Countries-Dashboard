/** @format */

export interface CountryName {
  common: string;
  official: string;
  nativeName?: {
    [lang: string]: {
      official: string;
      common: string;
    };
  };
}
