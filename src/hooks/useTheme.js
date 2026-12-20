import { useEffect, useState } from "react";

// Kunci ini juga dibaca skrip di index.html sebelum halaman dirender.
const THEME_KEY = "portfolio-theme";

const readTheme = () => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "light" || saved === "dark" ? saved : "system";
  } catch {
    return "system";
  }
};

export const useTheme = () => {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () =>
      document.documentElement.classList.toggle(
        "dark",
        theme === "dark" || (theme === "system" && systemDark.matches),
      );
    apply();
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Penyimpanan tidak tersedia; pilihan hanya berlaku di kunjungan ini.
    }
    systemDark.addEventListener("change", apply);
    return () => systemDark.removeEventListener("change", apply);
  }, [theme]);

  return [theme, setTheme];
};
