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
import { theme, typography } from "../styles";

const SORT_BY_NAME_LABEL = "Sort by name";
const SORT_BY_POPULATION_LABEL = "Sort by population";

const useStyles = createUseStyles({
  footer: {
    position: "fixed",
    left: 0,
    bottom: 0,
    width: "100%",
    fontSize: 15,
    color: theme.colors.gray,
    textAlign: "center",
    fontWeight: 400,
    letterSpacing: 0.5,
    opacity: 0.8,
    background: theme.colors.footerBg,
    padding: "8px 0",
    zIndex: 10,
    boxShadow: theme.colors.footerShadow,
  },
  listContainer: {
    width: "100%",
    maxWidth: 762,
    margin: "0 auto",
    height: "60vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    "@media (max-width: 600px)": {
      height: "50vh",
    },
  },
  centerWrapper: {
    fontFamily: typography.fontFamily,
    minHeight: "92vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: `url("/src/assets/backgrounds/countries-map.webp")`,
  },
  titleImg: {
    maxWidth: 400,
    width: "100%",
    marginBottom: 16,
    display: "block",
  },
  searchSortContainer: {
    background: theme.colors.containerBg,
    borderRadius: 16,
    boxShadow: theme.colors.cardShadow,
    padding: 20,
    marginBottom: 32,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 16,
    width: "95%",
    maxWidth: 700,
    position: "relative",
    overflow: "hidden",
    "&::before": {
      position: "absolute",
      left: 0,
      top: 0,
      width: "100%",
      height: "100%",
      pointerEvents: "none",
      zIndex: 0,
    },
    "@media (max-width: 600px)": {
      padding: 12,
      gap: 10,
    },
  },
  sortRow: {
    display: "flex",
    gap: 24,
    marginBottom: 8,
    "@media (max-width: 600px)": {
      gap: 10,
      flexDirection: "row",
      alignItems: "stretch",
    },
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    color: theme.colors.black,
    marginBottom: 12,
    textAlign: "center",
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
        <div className={classes.subtitle}>
          Explore countries by population, capital city, and flag.
        </div>
        <div className={classes.searchSortContainer}>
          <SearchBox
            value={countriesViewStore.searchQuery}
            onChange={countriesViewStore.setSearchQuery.bind(
              countriesViewStore
            )}
          />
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
        </div>
        <div className={classes.listContainer}>
          <CountryList />
        </div>
        <div className={classes.footer}>© Created by Linoy Hadar</div>
      </div>
    </>
  );
});

export default Dashboard;
