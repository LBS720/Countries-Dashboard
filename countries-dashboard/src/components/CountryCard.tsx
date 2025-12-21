/** @format */

import React from "react";
import { createUseStyles } from "react-jss";
import { theme, typography } from "../styles";
import type { Country } from "../models/Country";
import usersIcon from "../assets/icons/users-icon.svg";

const NO_CAPITAL = "No capital";
const FLAG_ALT_SUFFIX = " flag";

const useStyles = createUseStyles({
  card: {
    background: theme.colors.cardBg,
    borderRadius: 16,
    boxShadow: theme.colors.cardShadow,
    padding: 20,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    minHeight: 64,
    width: "95%",
    maxWidth: 700,
    margin: "0 auto",
    gap: 18,
    transition: "box-shadow 0.2s, transform 0.2s",
    cursor: "pointer",
    "&:hover": {
      boxShadow: theme.colors.cardShadowHover,
      transform: "translateY(-4px) scale(1)",
    },
    "@media (max-width: 500px)": {
      padding: 10,
      gap: 8,
    },
  },
  textBlock: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    minWidth: 100,
  },
  left: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    minWidth: 70,
    gap: 6,
  },
  flag: {
    width: 56,
    height: 40,
    borderRadius: 8,
    boxShadow: theme.colors.cardFlagShadow,
    background: theme.colors.white,
    objectFit: "contain",
    display: "block",
    marginBottom: 4,
    fontSize: 40,
    "@media (max-width: 500px)": {
      width: 32,
      height: 22,
      fontSize: 24,
    },
  },
  name: {
    fontSize: 16,
    fontWeight: typography.fontWeight.bold,
    color: theme.colors.black,
    textAlign: "center",
    marginBottom: 2,
    "@media (max-width: 500px)": {
      fontSize: 12,
    },
  },
  capital: {
    fontSize: 13,
    color: theme.colors.gray,
    textAlign: "center",
    marginBottom: 2,
    "@media (max-width: 500px)": {
      fontSize: 10,
    },
  },
  right: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginLeft: "auto",
  },
  usersIcon: {
    width: 20,
    height: 20,
    display: "inline-block",
    marginRight: 4,
    verticalAlign: "middle",
    color: theme.colors.gray,
  },
  population: {
    fontSize: 15,
    color: theme.colors.black,
    fontWeight: typography.fontWeight.medium,
    textAlign: "left",
    "@media (max-width: 500px)": {
      fontSize: 10,
    },
  },
});

interface CountryCardProps {
  country: Country;
}

const CountryCard: React.FC<CountryCardProps> = ({ country }) => {
  const classes = useStyles();

  return (
    <div className={classes.card}>
      {country.flags && country.flags.png ? (
        <img
          src={country.flags.png}
          alt={country.name.common + FLAG_ALT_SUFFIX}
          className={classes.flag}
        />
      ) : (
        <span className={classes.flag}>
          {country.flags.png || country.flags.svg}
        </span>
      )}
      <div className={classes.textBlock}>
        <div className={classes.name}>{country.name.common}</div>
        <div className={classes.capital}>
          {country.capital ? country.capital[0] : NO_CAPITAL}
        </div>
      </div>
      <div className={classes.right}>
        <img src={usersIcon} alt="users" className={classes.usersIcon} />
        <div className={classes.population}>
          {country.population?.toLocaleString() ?? "-"}
        </div>
      </div>
    </div>
  );
};

export default CountryCard;
