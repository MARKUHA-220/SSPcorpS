export const INITIAL_THEME = "terminal";
export const SEASONAL_THEME_ENABLED = true;

export const AUTOMATIC_THEME_OPTION = {
  id: "auto",
  label: "Авто по времени года",
};

export const THEME_OPTIONS = [
  { id: "default", label: "Стандартная" },
  { id: "new-year", label: "Новогодняя" },
  { id: "halloween", label: "Хэллоуин" },
  { id: "terminal", label: "Терминал" },
];

export const HOLIDAY_EFFECTS = {
  "new-year": {
    snowflakeCount: 150,
    minSnowDuration: 7,
    maxSnowDuration: 50,
    maxSnowDrift: 70,
    imagePath: `${import.meta.env.BASE_URL}holiday-images/new-year.png`
  },
  halloween: {
    batCount: 25,
    minBatInterval: 1800,
    maxBatInterval: 36000,
    batFlightDuration: 1200,
    imagePath: `${import.meta.env.BASE_URL}holiday-images/halloween.png`,
  },
};

export function getAutomaticTheme(date = new Date()) {
  const month = date.getMonth();
  const day = date.getDate();

  if (!SEASONAL_THEME_ENABLED) {
    return INITIAL_THEME;
  }

  if ((month === 11 && day >= 1) || (month === 0 && day <= 14)) {
    return "new-year";
  }

  if (month === 9 && day >= 25 && day <= 31) {
    return "halloween";
  }

  return INITIAL_THEME;
}
