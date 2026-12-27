export type Theme = 'dark' | 'light'

export const THEME_STORAGE_KEY = 'portfolio-theme'

export function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.style.colorScheme = theme

  const themeColor = document.querySelector('meta[name="theme-color"]')
  if (themeColor) {
    themeColor.setAttribute('content', theme === 'light' ? '#f6f1e7' : '#07080c')
  }

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Preference stays in memory for this visit if storage is unavailable.
  }
}
