import { useState } from 'react'
import { applyTheme, type Theme } from '../lib/theme'
import { MoonIcon, SunIcon } from './Icons'

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(currentTheme)
  const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={nextTheme === 'light' ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={() => {
        applyTheme(nextTheme)
        setTheme(nextTheme)
      }}
    >
      {theme === 'dark' ? <SunIcon className="icon" /> : <MoonIcon className="icon" />}
    </button>
  )
}
