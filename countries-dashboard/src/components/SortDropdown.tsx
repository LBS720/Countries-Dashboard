/** @format */

import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { createUseStyles } from "react-jss";
import theme from "../styles/theme";
import { useState } from "react";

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
    maxWidth: 320,
    width: "100%",
    boxSizing: "border-box",
    marginBottom: 8,
  },
  select: {
    borderRadius: theme.borderRadius,
    background: theme.colors.white,
    fontWeight: 500,
    fontSize: 16,
    color: theme.colors.black,
  },
  label: {
    fontWeight: 500,
    marginBottom: 2,
  },
});

function SortDropdown<T extends string>({
  label,
  value,
  options,
  onChange,
}: SortDropdownProps<T>) {
  const classes = useStyles();
  const [open, setOpen] = useState(false);

  return (
    <div className={classes.root}>
      <FormControl fullWidth size="small">
        <InputLabel className={classes.label}>{label}</InputLabel>
        <Select
          label={label}
          value={value}
          onChange={(e) => onChange(e.target.value as T)}
          onOpen={() => setOpen(true)}
          onClose={() => setOpen(false)}
          sx={{
            borderTopLeftRadius: theme.borderRadius,
            borderTopRightRadius: theme.borderRadius,
            borderBottomLeftRadius: open ? 0 : theme.borderRadius,
            borderBottomRightRadius: open ? 0 : theme.borderRadius,
            background: theme.colors.white,
            fontWeight: 500,
            fontSize: 16,
            color: theme.colors.black,
            transition: "border-radius 0.25s cubic-bezier(.4,0,.2,1)",
          }}
          MenuProps={{
            PaperProps: {
              sx: {
                borderTopLeftRadius: 0,
                borderTopRightRadius: 0,
                borderBottomLeftRadius: theme.borderRadius,
                borderBottomRightRadius: theme.borderRadius,
                boxShadow: 3,
                maxHeight: 220,
              },
            },
          }}
        >
          {options.map((opt) => (
            <MenuItem key={opt.value} value={opt.value} sx={{ fontSize: 15 }}>
              {opt.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}

export default SortDropdown;
