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
    background: theme.colors.cardBg,
    borderRadius: theme.cardBorderRadius,
    boxShadow: theme.colors.cardShadow,
    padding: theme.cardPadding,
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    minWidth: 220,
    maxWidth: 320,
    margin: "auto",
    transition: theme.cardTransition,
    cursor: "pointer",
    "&:hover": {
      boxShadow: theme.colors.cardShadowHover,
      transform: "translateY(-4px) scale(1)",
    },
  },
  flag: {
    fontSize: theme.cardFlagFontSize,
    marginBottom: theme.cardFlagMarginBottom,
    borderRadius: theme.cardFlagBorderRadius,
    boxShadow: theme.colors.cardFlagShadow,
    background: theme.colors.cardFlagBg,
    width: theme.cardFlagWidth,
    height: theme.cardFlagHeight,
    objectFit: "contain",
    display: "block",
  },
  name: {
    fontSize: theme.cardNameFontSize,
    fontWeight: typography.fontWeight.bold,
    marginBottom: theme.cardNameMarginBottom,
    color: theme.colors.text,
  },
  capital: {
    fontSize: theme.cardCapitalFontSize,
    color: theme.colors.cardCapital,
    marginBottom: theme.cardCapitalMarginBottom,
  },
  population: {
    fontSize: theme.cardPopulationFontSize,
    color: theme.colors.text,
    fontWeight: typography.fontWeight.medium,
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
      <div className={classes.name}>{country.name.common}</div>
      <div className={classes.capital}>
        {country.capital ? country.capital[0] : NO_CAPITAL}
      </div>
      <div className={classes.population}>
        {country.population?.toLocaleString() ?? "-"} {PEOPLE_SUFFIX}
      </div>
    </div>
  );
};

export default CountryCard;
