/** @format */

import React from "react";
import { createUseStyles } from "react-jss";
import { theme, typography } from "../styles";
import type { Country } from "../models/Country";

const NO_CAPITAL = "No capital";
const PEOPLE_SUFFIX = "people";
const FLAG_ALT_SUFFIX = " flag";

const useStyles = createUseStyles({
  card: {
    background: theme.colors.white,
    borderRadius: 16,
    boxShadow: theme.colors.cardShadow,
    padding: 20,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    minHeight: 64,
    width: "100%",
    maxWidth: 700,
    margin: "0 auto",
    gap: 24,
    transition: "box-shadow 0.2s, transform 0.2s",
    cursor: "pointer",
    "&:hover": {
      boxShadow: theme.colors.cardShadowHover,
      transform: "translateY(-4px) scale(1)",
    },
  },
  flag: {
    width: 64,
    height: 48,
    borderRadius: 8,
    boxShadow: theme.colors.cardFlagShadow,
    background: theme.colors.white,
    objectFit: "contain",
    display: "block",
    marginRight: 16,
    fontSize: 56,
    marginBottom: 12,
  },
  info: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 32,
    width: "100%",
    justifyContent: "space-between",
  },
  name: {
    fontSize: 20,
    fontWeight: typography.fontWeight.bold,
    color: theme.colors.black,
    minWidth: 120,
    marginBottom: 8,
  },
  capital: {
    fontSize: 16,
    color: theme.colors.gray,
    minWidth: 100,
    marginBottom: 4,
  },
  population: {
    fontSize: 16,
    color: theme.colors.black,
    fontWeight: typography.fontWeight.medium,
    minWidth: 100,
    textAlign: "right",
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
      <div className={classes.info}>
        <div className={classes.name}>{country.name.common}</div>
        <div className={classes.capital}>
          {country.capital ? country.capital[0] : NO_CAPITAL}
        </div>
        <div className={classes.population}>
          {country.population?.toLocaleString() ?? "-"} {PEOPLE_SUFFIX}
        </div>
      </div>
    </div>
  );
};

export default CountryCard;
