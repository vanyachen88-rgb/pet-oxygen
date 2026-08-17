// ============================================================
// 配色主題預設色票 — 對應 Sanity 後台的「網站配色主題」選項
// 每組皆為經過設計校對的完整色階，確保對比度與可讀性
// ============================================================

export interface ThemeTokens {
  bg: string;
  bgSoft: string;
  bgSoft2: string;
  primary50: string;
  primary100: string;
  primary200: string;
  primary300: string;
  primary400: string;
  primary500: string;
  primary600: string;
  primary700: string;
  primary800: string;
  primary900: string;
  accent300: string;
  accent400: string;
  accent500: string;
  accent600: string;
  text: string;
  textMuted: string;
  textSoft: string;
  border: string;
}

export const THEME_PRESETS: Record<string, ThemeTokens> = {
  "warm-green": {
    bg: "#fffdfa",
    bgSoft: "#f2f8ee",
    bgSoft2: "#e8f2e1",
    primary50: "#f2f8ee",
    primary100: "#e1eeda",
    primary200: "#c7dfbc",
    primary300: "#a3cb93",
    primary400: "#82b56e",
    primary500: "#669b52",
    primary600: "#517f40",
    primary700: "#456b37",
    primary800: "#38562d",
    primary900: "#2c4423",
    accent300: "#ffd9bf",
    accent400: "#f8bd97",
    accent500: "#f0a173",
    accent600: "#dd8556",
    text: "#33392c",
    textMuted: "#656f56",
    textSoft: "#909c80",
    border: "#e2ecd8",
  },
  "sky-blue": {
    bg: "#ffffff",
    bgSoft: "#f2f8fb",
    bgSoft2: "#e9f3f9",
    primary50: "#eef7fc",
    primary100: "#d9edf6",
    primary200: "#bfe3f5",
    primary300: "#93cceb",
    primary400: "#5fa9d6",
    primary500: "#3e8fc4",
    primary600: "#2f74a3",
    primary700: "#2c6e9b",
    primary800: "#234f6f",
    primary900: "#1c3c54",
    accent300: "#ffd9bf",
    accent400: "#f8bd97",
    accent500: "#f0a173",
    accent600: "#dd8556",
    text: "#24303f",
    textMuted: "#59697b",
    textSoft: "#8294a5",
    border: "#dce9f0",
  },
  "blush-pink": {
    bg: "#fffbfa",
    bgSoft: "#fdf1f0",
    bgSoft2: "#fbe4e1",
    primary50: "#fdf1f0",
    primary100: "#fadedb",
    primary200: "#f5c2bd",
    primary300: "#eb9d95",
    primary400: "#dd7a70",
    primary500: "#c85f54",
    primary600: "#a84a41",
    primary700: "#8d3f38",
    primary800: "#71332e",
    primary900: "#582924",
    accent300: "#ffe3bf",
    accent400: "#fccd97",
    accent500: "#f5b673",
    accent600: "#e29a53",
    text: "#3b2e2c",
    textMuted: "#78615d",
    textSoft: "#a6928e",
    border: "#f2ddd9",
  },
  "sunset-orange": {
    bg: "#fffcf9",
    bgSoft: "#fdf3e9",
    bgSoft2: "#fbe6d1",
    primary50: "#fdf3e9",
    primary100: "#fae2c6",
    primary200: "#f5c896",
    primary300: "#eda85f",
    primary400: "#e08a3a",
    primary500: "#c96f24",
    primary600: "#a6591e",
    primary700: "#8a4b1c",
    primary800: "#6f3c18",
    primary900: "#583014",
    accent300: "#c7e3bf",
    accent400: "#a3cf94",
    accent500: "#7fb96a",
    accent600: "#5f9d4c",
    text: "#3a2f26",
    textMuted: "#79695a",
    textSoft: "#a89a8b",
    border: "#f2e2cf",
  },
  lavender: {
    bg: "#fdfcff",
    bgSoft: "#f4f1fb",
    bgSoft2: "#e8e2f6",
    primary50: "#f4f1fb",
    primary100: "#e5ddf5",
    primary200: "#d0c2ec",
    primary300: "#b09fdd",
    primary400: "#8e7bc9",
    primary500: "#7160ae",
    primary600: "#5b4c8e",
    primary700: "#4c4076",
    primary800: "#3d345f",
    primary900: "#312a4c",
    accent300: "#ffd9e0",
    accent400: "#f8b9c6",
    accent500: "#ef94a7",
    accent600: "#d97389",
    text: "#312b3d",
    textMuted: "#655d75",
    textSoft: "#93899f",
    border: "#e1daf0",
  },
};

export function getThemeTokens(preset?: string | null): ThemeTokens {
  return THEME_PRESETS[preset ?? "warm-green"] ?? THEME_PRESETS["warm-green"];
}
