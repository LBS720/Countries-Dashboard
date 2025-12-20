/** @format */

import { createUseStyles } from "react-jss";
import theme from "../styles/theme";

interface SortDropdownProps<T extends string> {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}

const useStyles = createUseStyles({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    minWidth: 180,
  },
  label: {
    fontWeight: 500,
    marginBottom: 2,
    color: theme.colors.text,
    fontSize: 15,
  },
  select: {
    padding: theme.spacing.inputPadding,
    borderRadius: theme.borderRadius,
    border: `1.5px solid ${theme.colors.border}`,
    fontSize: theme.fontSize.input,
    background: theme.colors.secondary,
    color: theme.colors.text,
    fontWeight: 500,
    outline: "none",
    boxShadow: theme.colors.shadow,
    transition: "border-color 0.2s, box-shadow 0.2s",
    "&:hover": {
      borderColor: theme.colors.borderHover,
      boxShadow: theme.colors.shadowHover,
    },
    "&:focus": {
      borderColor: theme.colors.borderFocus,
      boxShadow: theme.colors.shadowFocus,
    },
  },
});

function SortDropdown<T extends string>({
  label,
  value,
  options,
  onChange,
}: SortDropdownProps<T>) {
  const classes = useStyles();
  return (
    <div className={classes.root}>
      <label className={classes.label}>{label}</label>
      <select
        className={classes.select}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SortDropdown;
