import { createContext, useState } from "react";
export const ThemeContext = createContext();
import useLocaleStorage from "../hooks/useLocaleStorage";

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useLocaleStorage("theme", "light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
