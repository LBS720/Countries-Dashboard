/** @format */

import React from "react";
import { Oval } from "react-loader-spinner";
import { createUseStyles } from "react-jss";
import theme from "../styles/theme";
import { typography } from "../styles";

const useStyles = createUseStyles({
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: theme.colors.loaderOverlay,
    zIndex: 9998,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  text: {
    fontFamily: typography.fontFamily,
    marginTop: 24,
    fontSize: 18,
    color: theme.colors.black,
    fontWeight: 500,
    textAlign: "center",
  },
});

const Loader: React.FC<{ text?: string }> = ({ text }) => {
  const classes = useStyles();
  return (
    <div className={classes.overlay}>
      <div className={classes.content}>
        <Oval
          height={56}
          width={56}
          color={theme.colors.blue}
          secondaryColor={theme.colors.lightGray}
          strokeWidth={5}
          strokeWidthSecondary={5}
          ariaLabel="loading-indicator"
        />
        {text && <div className={classes.text}>{text}</div>}
      </div>
    </div>
  );
};

export default Loader;
