/** @format */

import React, { useState } from "react";
import { createUseStyles } from "react-jss";
import SearchBox from "../components/SearchBox";
import CountryCard from "../components/CountryCard";
import titleImg from "../assets/titles/countries-dashboard-title.png";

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

const Dashboard: React.FC = () => {
  const [search, setSearch] = useState("");
  const classes = useStyles();
  return (
    <div className={classes.centerWrapper}>
      <img src={titleImg} className={classes.titleImg} />
      <SearchBox value={search} onChange={setSearch} />
      <CountryCard
        country={{
          name: {
            common: "Example Country",
            official: "",
          },
          flags: {
            png: "https://via.placeholder.com/150",
            svg: "",
          },
          population: 1000000,
        }}
      />
    </div>
  );
};

export default Dashboard;
