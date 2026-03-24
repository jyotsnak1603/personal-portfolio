'use client'
import { useState } from 'react'

const contacts = [
  { icon: '📧', label: 'Email', value: 'jyotsnak1603@gmail.com', link: 'mailto:jyotsnak1603@gmail.com', color: '0,245,255' },
  { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/jyotsnak16', link: 'https://www.linkedin.com/in/jyotsna-chaudhary-0a165828a/', color: '0,119,181' },
  { icon: '🐙', label: 'GitHub', value: 'github.com/jyotsnak16', link: 'https://github.com/jyotsnak1603', color: '131,56,236' },
  { icon: '📱', label: 'Phone', value: '+91 7906456749', link: 'tel:+917906456749', color: '6,255,165' },
]

const mysteries = [
  "What if the next app I build changes how your industry works?",
  "I have an idea I haven't built yet. Curious what it is?",
  "The best project in my portfolio hasn't been created yet.",
  "Every great team has a gap. Maybe I'm what's missing in yours.",
  "I debug faster than most people read error messages.",
]

export default function Contact() {
  const [hoveredContact, setHoveredContact] = useState<number | null>(null)
  const [mysteryIdx, setMysteryIdx] = useState(0)
  const [copied, setCopied] = useState<string | null>(null)

  const cycleMystery = () => setMysteryIdx(p => (p + 1) % mysteries.length)

  const copyEmail = () => {
    navigator.clipboard.writeText('jyotsnak1603@gmail.com')
    setCopied('email')
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="section-wrap">
      <div style={{ width: '100%', maxWidth: '900px', zIndex: 10 }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="level-badge">LEVEL 06 — FINAL BOSS CONTACT</div>
          <h2 className="section-title neon-cyan">CONTACT THE HERO</h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Rajdhani', letterSpacing: '2px', fontSize: '0.9rem' }}>
            OPEN CHANNEL FOR COLLABORATION
          </p>
        </div>

        {/* Contact grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '16px',
          marginBottom: '48px',
        }}>
          {contacts.map((c, i) => (
            <a
              key={c.label}
              href={c.link}
              target={c.link.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={`Contact via ${c.label}: ${c.value}`}
              onMouseEnter={() => setHoveredContact(i)}
              onMouseLeave={() => setHoveredContact(null)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px',
                padding: '28px 20px',
                background: hoveredContact === i ? `rgba(${c.color},0.1)` : 'rgba(255,255,255,0.03)',
                border: `1px solid rgba(${c.color},${hoveredContact === i ? '0.6' : '0.2'})`,
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
                boxShadow: hoveredContact === i ? `0 0 25px rgba(${c.color},0.2)` : 'none',
                transform: hoveredContact === i ? 'translateY(-4px)' : 'translateY(0)',
                cursor: 'none',
              }}
            >
              <span style={{
                fontSize: '1.8rem',
                filter: hoveredContact === i ? `drop-shadow(0 0 8px rgba(${c.color},0.8))` : 'none',
                transition: 'filter 0.3s',
              }}>
                {c.icon}
              </span>
              <div style={{
                fontFamily: 'Orbitron, monospace',
                fontSize: '0.55rem',
                letterSpacing: '2px',
                color: `rgb(${c.color})`,
              }}>
                {c.label.toUpperCase()}
              </div>
              <div style={{
                fontFamily: 'Rajdhani',
                fontSize: '0.8rem',
                color: 'rgba(255,255,255,0.5)',
                textAlign: 'center',
                wordBreak: 'break-all',
              }}>
                {c.value}
              </div>
            </a>
          ))}
        </div>

        {/* Quick email copy */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '60px',
        }}>
          <button
            onClick={copyEmail}
            className="game-btn"
            style={{ fontSize: '0.75rem' }}
          >
            {copied === 'email' ? '✓ COPIED!' : '⚡ COPY EMAIL ADDRESS'}
          </button>
        </div>

        {/* Mystery section */}
        <div style={{
          background: 'rgba(131,56,236,0.06)',
          border: '1px solid rgba(131,56,236,0.3)',
          padding: '36px 40px',
          textAlign: 'center',
          clipPath: 'polygon(20px 0%, 100% 0%, calc(100% - 20px) 100%, 0% 100%)',
          boxShadow: '0 0 40px rgba(131,56,236,0.08)',
        }}>
          <div style={{
            fontFamily: 'Orbitron, monospace',
            fontSize: '0.55rem',
            letterSpacing: '4px',
            color: 'rgba(131,56,236,0.7)',
            marginBottom: '20px',
          }}>
            ◈ ONE LAST THING ◈
          </div>

          <p style={{
            fontFamily: 'Rajdhani',
            fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
            fontWeight: 500,
            color: 'rgba(255,255,255,0.8)',
            lineHeight: 1.7,
            marginBottom: '28px',
            minHeight: '60px',
            letterSpacing: '0.5px',
            animation: 'fadeInScale 0.4s ease-out',
            key: mysteryIdx,
          } as React.CSSProperties}>
            &ldquo;{mysteries[mysteryIdx]}&rdquo;
          </p>

          <button
            onClick={cycleMystery}
            className="game-btn game-btn-pink"
            style={{ fontSize: '0.65rem', letterSpacing: '2px' }}
          >
            NEXT THOUGHT ▶
          </button>
        </div>

        {/* Footer */}
        <div style={{
          textAlign: 'center',
          marginTop: '48px',
          fontFamily: 'Orbitron, monospace',
          fontSize: '0.55rem',
          letterSpacing: '3px',
          color: 'rgba(255,255,255,0.15)',
        }}>
          BUILT BY JYOTSNA CHAUDHARY · 2026 · POWERED BY NEXT.JS + FUTURISTIC DREAMS
        </div>
      </div>
    </div>
  )
}