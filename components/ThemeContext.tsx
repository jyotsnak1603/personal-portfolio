'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type Theme = 'dark' | 'warm'

interface ThemeContextType {
  theme: Theme
  setTheme: (t: Theme) => void
  colors: {
    bg: string
    bgMid: string
    surface: string
    surfaceHover: string
    border: string
    text: string
    textMuted: string
    accent1: string
    accent2: string
    accent3: string
  }
}

const themes = {
  // ── DARK: True cyberpunk — jet black, electric neon, high contrast
  dark: {
    bg:           '#000000',          // pure black — max contrast
    bgMid:        '#0a0a0f',          // barely lifted — cards pop
    surface:      'rgba(255,255,255,0.07)',  // visible card surface
    surfaceHover: 'rgba(0,245,255,0.12)',
    border:       'rgba(0,245,255,0.4)',     // stronger border
    text:         '#ffffff',
    textMuted:    'rgba(255,255,255,0.80)',
    accent1:      '#00f5ff',          // electric cyan
    accent2:      '#ff006e',          // hot pink
    accent3:      '#ffbe0b',          // neon yellow
  },

  // ── WARM: Rich amber night — deep brown-black, golden neon
  warm: {
    bg:           '#0c0700',          // deep amber-black
    bgMid:        '#160d00',          // slightly lifted
    surface:      'rgba(255,180,0,0.07)',
    surfaceHover: 'rgba(255,140,0,0.14)',
    border:       'rgba(255,140,0,0.45)',
    text:         '#fff8ec',          // warm white
    textMuted:    'rgba(255,245,220,0.80)',
    accent1:      '#ff9d00',          // bright amber
    accent2:      '#ff3d00',          // fire red-orange
    accent3:      '#ffe066',          // soft gold
  },
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark')

  useEffect(() => {
    let saved = localStorage.getItem('portfolio-theme') as Theme
    if (saved === 'light' as any) saved = 'dark'
    if (saved) setThemeState(saved)
  }, [])

  const setTheme = (t: Theme) => {
    setThemeState(t)
    localStorage.setItem('portfolio-theme', t)
    document.body.className = `theme-${t}`
  }

  const colors = themes[theme]

  return (
    <ThemeContext.Provider value={{ theme, setTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}