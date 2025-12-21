/** @format */

import React from "react";
import { createUseStyles } from "react-jss";
import SearchBox from "../components/SearchBox";
import CountryList from "../components/CountryList";
import titleImg from "../assets/titles/countries-dashboard-title.png";
import { observer } from "mobx-react-lite";
import Loader from "../components/Loader";
import { NOTIFICATION_MESSAGES } from "../notifications/notificationMessages";
import { countriesViewStore } from "../store/countriesViewStore";
import { SortByName } from "../enums/SortByName";
import { SortByPopulation } from "../enums/SortByPopulation";
import SortDropdown from "../components/SortDropdown";
import { countriesStore } from "../store/countriesStore";
import { useDashboardNotifications } from "../notifications/DashboardNotifications";
import { typography } from "../styles";

const SORT_BY_NAME_LABEL = "Sort by name";
const SORT_BY_POPULATION_LABEL = "Sort by population";

const useStyles = createUseStyles({
  centerWrapper: {
    fontFamily: typography.fontFamily,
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
  const { handleSortByName, handleSortByPopulation } =
    useDashboardNotifications();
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

  return (
    <>
      {countriesStore.isLoading && (
        <Loader text={NOTIFICATION_MESSAGES.COUNTRIES_LOADING} />
      )}
      <div className={classes.centerWrapper}>
        <img src={titleImg} className={classes.titleImg} />
        <div className={classes.sortRow}>
          <SortDropdown
            label={SORT_BY_NAME_LABEL}
            value={nameSort}
            options={nameSortOptions}
            onChange={handleSortByName}
          />
          <SortDropdown
            label={SORT_BY_POPULATION_LABEL}
            value={populationSort}
            options={populationSortOptions}
            onChange={handleSortByPopulation}
          />
        </div>
        <SearchBox
          value={countriesViewStore.searchQuery}
          onChange={countriesViewStore.setSearchQuery.bind(countriesViewStore)}
        />
        <CountryList />
      </div>
    </>
  );
});

export default Dashboard;
