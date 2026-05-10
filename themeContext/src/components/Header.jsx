import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
export const Header = () => {
  const { themeToggle, theme } = useContext(ThemeContext);
  return (
    <>
      <button onClick={themeToggle}>
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>
    </>
  );
};
