import { useEffect, useState } from "react";

export type Theme = "default" | "light" | "hacker";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("theme");
    return (saved as Theme) || "default";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("theme-light", "theme-hacker");

    if (theme !== "default") {
      root.classList.add(`theme-${theme}`);
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  return { theme, setTheme };
}
