import { useEffect, useState } from "react";

export type Theme = "day" | "night";

function currentTheme(): Theme {
  if (typeof document === "undefined") return "day";
  return document.documentElement.dataset.theme === "night" ? "night" : "day";
}

/**
 * Reads the theme that ThemeToggle writes to <html data-theme> and
 * re-renders whenever it changes.
 */
export default function useTheme(): Theme {
  const [theme, setTheme] = useState<Theme>(currentTheme);

  useEffect(() => {
    const root = document.documentElement;
    setTheme(currentTheme());

    const observer = new MutationObserver(() => setTheme(currentTheme()));
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  return theme;
}
