import React from "react";

export default function ThemeSwitcher({ theme, setTheme }) {
  return (
    <button
      className="theme-switch"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
}
