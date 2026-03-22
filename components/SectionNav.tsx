'use client'
import { useState } from 'react'
import { useTheme } from './ThemeContext'

const NAV_ITEMS = [
  { id: 0, label: 'Story',        icon: '🗺️' },
  { id: 1, label: 'Skills',       icon: '⚡' },
  { id: 2, label: 'Projects',     icon: '🚀' },
  { id: 3, label: 'Training',     icon: '📚' },
  { id: 4, label: 'Achievements', icon: '🏆' },
  { id: 5, label: 'Education',    icon: '🎓' },
  { id: 6, label: 'Contact',      icon: '📡' },
]

interface SectionNavProps {
  currentSection: number
  onNavigate: (idx: number) => void
}

export default function SectionNav({ currentSection, onNavigate }: SectionNavProps) {
  const { colors } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [hovered, setHovered] = useState<number|null>(null)

  return (
    <>
      {/* ── DESKTOP: horizontal pill bar ── */}
      <div style={{
        position: 'fixed',
        top: '10px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 700,
        display: 'flex',
        alignItems: 'center',
        gap: '2px',
        background: 'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        border: `1px solid rgba(0,245,255,0.18)`,
        borderRadius: '40px',
        padding: '5px 8px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,245,255,0.08)',
      }}
      className="section-nav-desktop"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = currentSection === item.id
          const isHov    = hovered === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                padding: isActive ? '6px 14px' : '6px 10px',
                borderRadius: '30px',
                border: 'none',
                background: isActive
                  ? `rgba(0,245,255,0.15)`
                  : isHov ? 'rgba(255,255,255,0.07)' : 'transparent',
                color: isActive ? '#00f5ff' : isHov ? '#ffffff' : 'rgba(255,255,255,0.55)',
                fontFamily: 'Orbitron, monospace',
                fontSize: '0.58rem',
                fontWeight: isActive ? 700 : 500,
                letterSpacing: '1px',
                cursor: 'none',
                transition: 'all 0.25s ease',
                boxShadow: isActive ? '0 0 12px rgba(0,245,255,0.3), inset 0 0 8px rgba(0,245,255,0.08)' : 'none',
                outline: isActive ? '1px solid rgba(0,245,255,0.35)' : 'none',
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{
                fontSize: '0.8rem',
                filter: isActive ? `drop-shadow(0 0 4px rgba(0,245,255,0.7))` : 'none',
                transition: 'filter 0.25s',
              }}>
                {item.icon}
              </span>
              {(isActive || isHov) && (
                <span>{item.label.toUpperCase()}</span>
              )}
            </button>
          )
        })}
      </div>

      {/* ── MOBILE: hamburger menu ── */}
      <div className="section-nav-mobile" style={{
        position: 'fixed',
        top: '10px',
        left: '14px',
        zIndex: 700,
      }}>
        {/* Hamburger button */}
        <button
          onClick={() => setMenuOpen(o => !o)}
          style={{
            width: '38px', height: '38px', borderRadius: '50%',
            background: 'rgba(0,0,0,0.8)',
            border: '1px solid rgba(0,245,255,0.35)',
            color: '#00f5ff',
            fontSize: '1rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 0 10px rgba(0,245,255,0.2)',
            transition: 'all 0.25s',
            backdropFilter: 'blur(10px)',
          }}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        {/* Dropdown menu */}
        {menuOpen && (
          <div style={{
            position: 'absolute',
            top: '46px',
            left: 0,
            background: 'rgba(0,0,0,0.92)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(0,245,255,0.2)',
            borderRadius: '12px',
            padding: '8px',
            minWidth: '180px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            animation: 'fadeInScale 0.2s ease-out',
          }}>
            {NAV_ITEMS.map((item) => {
              const isActive = currentSection === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => { onNavigate(item.id); setMenuOpen(false) }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: 'none',
                    background: isActive ? 'rgba(0,245,255,0.12)' : 'transparent',
                    color: isActive ? '#00f5ff' : 'rgba(255,255,255,0.75)',
                    fontFamily: 'Orbitron, monospace',
                    fontSize: '0.68rem',
                    letterSpacing: '1px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s',
                    outline: isActive ? '1px solid rgba(0,245,255,0.3)' : 'none',
                  }}
                >
                  <span style={{ fontSize: '1rem' }}>{item.icon}</span>
                  {item.label.toUpperCase()}
                  {isActive && (
                    <span style={{
                      marginLeft: 'auto',
                      width: '6px', height: '6px', borderRadius: '50%',
                      background: '#00f5ff',
                      boxShadow: '0 0 6px #00f5ff',
                    }}/>
                  )}
                </button>
              )
            })}
          </div>
        )}
      </div>
    </>
  )
}