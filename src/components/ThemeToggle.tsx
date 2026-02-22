import { useState, useEffect } from "react";

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(() =>
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <button
      className="p-1 px-3 bg-blue-800 dark:bg-gray-700 hover:bg-blue-900 dark:hover:bg-gray-600 rounded text-white text-sm"
      onClick={() => setDarkMode(!darkMode)}
    >
      {darkMode ? "☀ Claro" : "🌙 Oscuro"}
    </button>
  );
};

export default ThemeToggle;
