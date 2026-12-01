import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();

function getInitialTheme() {
  const prefersDark = window.matchMedia("(prefers-color-scheme:dark)").matches;
  return prefersDark;
}

function GlobalProvider({ children }) {
  const [isDarkTheme, setDarkTheme] = useState(() => getInitialTheme());
  const [query, setQuery] = useState("");

  function toggleDarkTheme() {
    const newTheme = !isDarkTheme;
    setDarkTheme(newTheme);
  }

  useEffect(() => {
    const body = document.querySelector("body");
    body.classList.toggle("dark-theme", isDarkTheme);
  }, [isDarkTheme]);

  return (
    <AppContext.Provider
      value={{ isDarkTheme, toggleDarkTheme, query, setQuery }}
    >
      {children}
    </AppContext.Provider>
  );
}

function useGlobalContext() {
  const val = useContext(AppContext);
  if (val === undefined) {
    throw new Error("GlobalContext used outside bounds.");
  }
  return val;
}

export { GlobalProvider, useGlobalContext };
