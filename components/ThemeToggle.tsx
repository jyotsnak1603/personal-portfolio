'use client'
import { useTheme, Theme } from './ThemeContext'

const modes: { key: Theme; label: string; icon: string; desc: string }[] = [
  { key: 'dark',  label: 'CYBER',  icon: '⚡', desc: 'Cyberpunk Black'  },
  { key: 'warm',  label: 'EMBER',  icon: '🔥', desc: 'Warm Amber Night' },
]

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  const handleSet = (t: Theme) => {
    setTheme(t)
    // Apply body class for CSS-level theme overrides
    document.body.classList.remove('theme-light', 'theme-warm', 'theme-dark')
    document.body.classList.add(`theme-${t}`)
  }

  return (
    <div style={{
      position: 'fixed', top: '8px', right: '16px',
      zIndex: 800,
      display: 'flex', gap: '5px', alignItems: 'center',
    }}>
      {modes.map(m => (
        <button
          key={m.key}
          onClick={() => handleSet(m.key)}
          title={m.desc}
          aria-label={`Switch to ${m.label} theme`}
          style={{
            fontFamily: 'Orbitron, monospace',
            fontSize: '0.62rem',
            letterSpacing: '1px',
            padding: '5px 10px',
            border: `1px solid ${theme === m.key ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.18)'}`,
            background: theme === m.key ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.5)',
            color: theme === m.key ? '#fff' : 'rgba(255,255,255,0.45)',
            cursor: 'none',
            transition: 'all 0.25s',
            backdropFilter: 'blur(10px)',
            clipPath: 'polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)',
            boxShadow: theme === m.key ? '0 0 12px rgba(255,255,255,0.15)' : 'none',
          }}
        >
          {m.icon} {m.label}
        </button>
      ))}
    </div>
  )
}