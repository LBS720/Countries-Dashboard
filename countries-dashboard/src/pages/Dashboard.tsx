/** @format */

import React, { useEffect } from "react";
import { createUseStyles } from "react-jss";
import SearchBox from "../components/SearchBox";
import CountryList from "../components/CountryList";
import titleImg from "../assets/titles/countries-dashboard-title.png";
import { observer } from "mobx-react-lite";
import { countriesViewStore } from "../store/countriesViewStore";
import { countriesStore } from "../store/countriesStore";

const useStyles = createUseStyles({
  centerWrapper: {
    minHeight: "92vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "none",
  },
  titleImg: {
    maxWidth: 400,
    width: "100%",
    marginBottom: 32,
    display: "block",
  },
});

const Dashboard: React.FC = observer(() => {
  const classes = useStyles();

  useEffect(() => {
    if (!countriesStore.countries.length) {
      countriesStore.loadCountries();
    }
  }, []);

  return (
    <div className={classes.centerWrapper}>
      <img src={titleImg} className={classes.titleImg} />
      <SearchBox
        value={countriesViewStore.searchQuery}
        onChange={countriesViewStore.setSearchQuery.bind(countriesViewStore)}
      />
      <CountryList />
    </div>
  );
});

export default Dashboard;
