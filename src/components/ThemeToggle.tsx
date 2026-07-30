import { useEffect, useState } from "react";
import { motion } from "motion/react";
import "./ThemeToggle.css";

type Theme = "day" | "night";

function initialTheme(): Theme {
  const saved = localStorage.getItem("garden-theme");
  if (saved === "day" || saved === "night") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "night" : "day";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("garden-theme", theme);
  }, [theme]);

  return (
    <motion.button
      className="theme-toggle"
      onClick={() => setTheme(theme === "day" ? "night" : "day")}
      whileHover={{ scale: 1.1, rotate: 8 }}
      whileTap={{ scale: 0.9 }}
      aria-label={theme === "day" ? "Switch to night garden" : "Switch to day garden"}
      title={theme === "day" ? "night garden" : "day garden"}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -120, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.45, duration: 0.6 }}
        style={{ display: "block" }}
        aria-hidden="true"
      >
        {theme === "day" ? "☀️" : "🌙"}
      </motion.span>
    </motion.button>
  );
}
