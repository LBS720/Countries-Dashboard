/** @format */

import React, { useEffect } from "react";
import { createUseStyles } from "react-jss";
import SearchBox from "../components/SearchBox";
import CountryList from "../components/CountryList";
import titleImg from "../assets/titles/countries-dashboard-title.png";
import { observer } from "mobx-react-lite";
import { countriesViewStore } from "../store/countriesViewStore";
import { SortByName } from "../enums/SortByName";
import { SortByPopulation } from "../enums/SortByPopulation";
import SortDropdown from "../components/SortDropdown";
import { countriesStore } from "../store/countriesStore";

const SORT_BY_NAME_LABEL = "Sort by name";
const SORT_BY_POPULATION_LABEL = "Sort by population";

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
  sortRow: {
    display: "flex",
    gap: 24,
    marginBottom: 16,
  },
});

const Dashboard: React.FC = observer(() => {
  const classes = useStyles();
  const nameSort = countriesViewStore.sortByName || SortByName.None;
  const populationSort =
    countriesViewStore.sortByPopulation || SortByPopulation.None;

  const nameSortOptions = [
    { value: SortByName.None, label: "None" },
    { value: SortByName.Asc, label: "A → Z" },
    { value: SortByName.Desc, label: "Z → A" },
  ];

  const populationSortOptions = [
    { value: SortByPopulation.None, label: "None" },
    { value: SortByPopulation.Asc, label: "Low → High" },
    { value: SortByPopulation.Desc, label: "High → Low" },
  ];

  useEffect(() => {
    if (!countriesStore.countries.length) {
      countriesStore.loadCountries();
    }
  }, []);

  return (
    <div className={classes.centerWrapper}>
      <img src={titleImg} className={classes.titleImg} />
      <div className={classes.sortRow}>
        <SortDropdown
          label={SORT_BY_NAME_LABEL}
          value={nameSort}
          options={nameSortOptions}
          onChange={countriesViewStore.setSortByName.bind(countriesViewStore)}
        />
        <SortDropdown
          label={SORT_BY_POPULATION_LABEL}
          value={populationSort}
          options={populationSortOptions}
          onChange={countriesViewStore.setSortByPopulation.bind(
            countriesViewStore
          )}
        />
      </div>
      <SearchBox
        value={countriesViewStore.searchQuery}
        onChange={countriesViewStore.setSearchQuery.bind(countriesViewStore)}
      />
      <CountryList />
    </div>
  );
});

export default Dashboard;
