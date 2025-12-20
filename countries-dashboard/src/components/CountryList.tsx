/** @format */

import React from "react";
import { observer } from "mobx-react-lite";
import { createUseStyles } from "react-jss";
import { countriesViewStore } from "../store/countriesViewStore";
import CountryCard from "./CountryCard";

const NO_COUNTRIES_FOUND = "No countries found";

const useStyles = createUseStyles({
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    width: "100%",
    maxWidth: 762,
    margin: "0 auto",
    maxHeight: "60vh",
    overflowY: "auto",
  },
});

const CountryList: React.FC = observer(() => {
  const countries = countriesViewStore.filteredCountries;
  const classes = useStyles();

  if (!countriesViewStore.searchQuery) {
    return null;
  }

  if (!countries.length) {
    return <div>{NO_COUNTRIES_FOUND}</div>;
  }

  return (
    <div className={classes.list}>
      {countries.map((country) => (
        <CountryCard key={country.name.common} country={country} />
      ))}
    </div>
  );
});

export default CountryList;
