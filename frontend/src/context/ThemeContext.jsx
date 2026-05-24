import React, {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";

// Create Context
const ThemeContext = createContext();

// Provider Component
export function ThemeProvider({ children }) {

  const [darkMode, setDarkMode] = useState(true);

  // Load saved theme on first render
  useEffect(() => {

    const savedTheme =
      localStorage.getItem("theme");

    if (savedTheme === "light") {
      setDarkMode(false);
    } else {
      setDarkMode(true);
    }

  }, []);

  // Apply theme to document + save in localStorage
  useEffect(() => {

    const root = document.documentElement;

    if (darkMode) {

      root.classList.add("dark");
      root.classList.remove("light");

      localStorage.setItem("theme", "dark");

    } else {

      root.classList.add("light");
      root.classList.remove("dark");

      localStorage.setItem("theme", "light");
    }

  }, [darkMode]);

  // Toggle function
  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        toggleTheme
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

// Custom Hook
export function useTheme() {
  return useContext(ThemeContext);
}