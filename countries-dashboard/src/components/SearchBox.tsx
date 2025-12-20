/** @format */

import React from "react";
import { createUseStyles } from "react-jss";
import { theme, typography } from "../styles";
import searchIcon from "../assets/icons/search-icon.svg";
import closeIcon from "../assets/icons/close-icon.svg";

const DEFAULT_PLACEHOLDER = "Search...";

const useStyles = createUseStyles({
  searchBoxWrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    margin: "0 auto",
    marginBottom: 24,
  },
  searchBoxInner: {
    position: "relative",
    width: "100%",
    maxWidth: 686,
    minWidth: 0,
    display: "flex",
    alignItems: "center",
    height: 50,
  },
  searchInput: {
    width: "100%",
    height: 50,
    padding: "0 44px 0 36px",
    border: `1.5px solid ${theme.colors.searchBoxBorder}`,
    borderRadius: theme.borderRadius,
    fontSize: theme.fontSize.input,
    fontFamily: typography.fontFamily,
    outline: "none",
    background: theme.colors.searchBoxBg,
    color: theme.colors.text,
    boxShadow: theme.colors.searchBoxShadow,
    transition: "box-shadow 0.2s, border-color 0.2s",
    "&:hover": {
      borderColor: theme.colors.searchBoxBorderHover,
      boxShadow: theme.colors.searchBoxShadowHover,
    },
    "&:focus": {
      borderColor: theme.colors.searchBoxBorderFocus,
      boxShadow: theme.colors.searchBoxShadowFocus,
    },
    "::placeholder": {
      color: theme.colors.searchBoxPlaceholder,
      opacity: 1,
    },
  },
  icon: {
    position: "absolute",
    right: 16,
    top: "50%",
    transform: "translateY(-50%)",
    width: 22,
    height: 22,
    pointerEvents: "none",
    objectFit: "contain",
  },
  clearButton: {
    position: "absolute",
    left: 12,
    top: "50%",
    transform: "translateY(-50%)",
    width: 22,
    height: 22,
    background: "none",
    border: "none",
    padding: 0,
    margin: 0,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: theme.colors.searchBoxPlaceholder,
    transition: "color 0.2s",
    "&:hover": {
      color: theme.colors.searchBoxBorderFocus,
    },
  },
});

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const SearchBox: React.FC<SearchBoxProps> = ({
  value,
  onChange,
  placeholder,
}) => {
  const classes = useStyles();
  return (
    <div className={classes.searchBoxWrapper}>
      <div className={classes.searchBoxInner}>
        <input
          className={classes.searchInput}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder || DEFAULT_PLACEHOLDER}
          autoComplete="off"
        />
        <img src={searchIcon} alt="Search" className={classes.icon} />
        {value && (
          <button
            type="button"
            className={classes.clearButton}
            aria-label="Clear search"
            onClick={() => onChange("")}
          >
            <img
              src={closeIcon}
              alt="Clear"
              width={12}
              height={12}
              style={{ display: "block" }}
            />
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBox;
