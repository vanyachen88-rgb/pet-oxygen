import type { ThemeTokens } from "@/lib/theme";

/**
 * 將主題色票 + 文字縮放比例，轉換為要注入 :root 的 CSS 變數字串。
 * 於 (site)/layout.tsx 以 <style> 標籤輸出，讓 CMS 設定即時套用到全站。
 */
export function buildThemeCssVars(
  theme: ThemeTokens,
  fontScale: number,
  headingScale: number
): string {
  return `:root {
  --color-bg: ${theme.bg};
  --color-bg-soft: ${theme.bgSoft};
  --color-bg-soft-2: ${theme.bgSoft2};
  --color-primary-50: ${theme.primary50};
  --color-primary-100: ${theme.primary100};
  --color-primary-200: ${theme.primary200};
  --color-primary-300: ${theme.primary300};
  --color-primary-400: ${theme.primary400};
  --color-primary-500: ${theme.primary500};
  --color-primary-600: ${theme.primary600};
  --color-primary-700: ${theme.primary700};
  --color-primary-800: ${theme.primary800};
  --color-primary-900: ${theme.primary900};
  --color-accent-300: ${theme.accent300};
  --color-accent-400: ${theme.accent400};
  --color-accent-500: ${theme.accent500};
  --color-accent-600: ${theme.accent600};
  --color-text: ${theme.text};
  --color-text-muted: ${theme.textMuted};
  --color-text-soft: ${theme.textSoft};
  --color-border: ${theme.border};
  --site-heading-scale: ${headingScale};
}
html {
  font-size: calc(16px * ${fontScale});
}`;
}
