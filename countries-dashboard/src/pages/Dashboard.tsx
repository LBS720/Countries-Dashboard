/** @format */

import titleImg from "../assets/titles/countries-dashboard-title.png";
/** @format */

import React, { useState } from "react";
import SearchBox from "../components/SearchBox";

import { createUseStyles } from "react-jss";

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
    </div>
  );
};

export default Dashboard;
