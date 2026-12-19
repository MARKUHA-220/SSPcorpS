import { useEffect, useState } from "react";
import {
  getAutomaticTheme,
  INITIAL_THEME,
  SEASONAL_THEME_ENABLED,
} from "./themeConfig";

function getTimeUntilNextDay() {
  const now = new Date();
  const nextDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return nextDay.getTime() - now.getTime();
}

export function useTheme() {
  const [themeMode, setThemeMode] = useState(
    SEASONAL_THEME_ENABLED ? "auto" : INITIAL_THEME,
  );
  const [automaticTheme, setAutomaticTheme] = useState(
    SEASONAL_THEME_ENABLED ? getAutomaticTheme : () => INITIAL_THEME,
  );
  const theme =
    themeMode === "auto" && SEASONAL_THEME_ENABLED
      ? automaticTheme
      : themeMode;

  useEffect(() => {
    if (!SEASONAL_THEME_ENABLED) return undefined;

    let timeoutId;

    const updateAutomaticTheme = () => {
      setAutomaticTheme(getAutomaticTheme());
      timeoutId = window.setTimeout(updateAutomaticTheme, getTimeUntilNextDay());
    };

    timeoutId = window.setTimeout(updateAutomaticTheme, getTimeUntilNextDay());
    return () => window.clearTimeout(timeoutId);
  }, []);

  return { theme, themeMode, automaticTheme, setThemeMode };
}
