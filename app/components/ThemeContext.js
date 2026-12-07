"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext({
  theme: "retro",
  isClassic: false,
  toggleTheme: () => {},
});

const THEME_STORAGE_KEY = "trimify_ui_theme";

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("retro");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "classic" || saved === "retro") {
        setTheme(saved);
        document.documentElement.setAttribute("data-theme", saved);
      } else {
        document.documentElement.setAttribute("data-theme", "retro");
      }
    } catch {
      document.documentElement.setAttribute("data-theme", "retro");
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "retro" ? "classic" : "retro";
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {}
      if (typeof document !== "undefined") {
        document.documentElement.setAttribute("data-theme", next);
      }
      return next;
    });
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isClassic: theme === "classic",
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
