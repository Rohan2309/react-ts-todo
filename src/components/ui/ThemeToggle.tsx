
import React from "react";
import { useTheme } from "../../app/context/ThemeContext";

export default function ThemeToggle() {
  const { dark, setDark } = useTheme();
  return (
    <button className="theme-toggle btn btn-primary" onClick={() => setDark(!dark)}>
      {dark ? "Light Mode" : "Dark Mode"}
    </button>
  );
}
