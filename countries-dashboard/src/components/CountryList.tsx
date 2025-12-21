/** @format */

import React, { useEffect, useRef } from "react";
import { observer } from "mobx-react-lite";
import { createUseStyles } from "react-jss";
import { countriesViewStore } from "../store/countriesViewStore";
import CountryCard from "./CountryCard";
import { useNotification } from "../hooks/useNotification";
import { NotificationType } from "./NotificationType";
import { NOTIFICATION_MESSAGES } from "../notifications/notificationMessages";

const NO_COUNTRIES_FOUND = "No countries found";
const NO_COUNTRIES = 0;

const useStyles = createUseStyles({
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    width: "100%",
    maxWidth: 762,
    margin: "0 auto",
    maxHeight: "32vh",
    overflowY: "auto",
    "@media (max-width: 600px)": {
      maxHeight: "50vh",
    },
  },
});

const CountryList: React.FC = observer(() => {
  const countries = countriesViewStore.filteredCountries;
  const classes = useStyles();
  const { showNotification } = useNotification();
  const prevLength = useRef<number>(countries.length);

  useEffect(() => {
    if (
      countries.length === NO_COUNTRIES &&
      prevLength.current > NO_COUNTRIES &&
      countriesViewStore.searchQuery
    ) {
      showNotification(
        NOTIFICATION_MESSAGES.NO_COUNTRIES_FOUND,
        NotificationType.Warning
      );
    }
    prevLength.current = countries.length;
  }, [countries.length, showNotification]);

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
