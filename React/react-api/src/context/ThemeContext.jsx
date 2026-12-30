import { Children, useContext } from "react";
import { useState, createContext } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({children}) => {
  const [isDark, setIsDark] = useState(false);

  const value = { isDark, setIsDark };

  return (
    <ThemeContext.Provider value={value}>{Children}</ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
