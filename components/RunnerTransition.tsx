'use client'
import { useEffect, useState } from 'react'

interface RunnerTransitionProps {
  onComplete: () => void
  direction?: 'forward' | 'back'
}

export default function RunnerTransition({ onComplete, direction = 'forward' }: RunnerTransitionProps) {
  const [phase, setPhase] = useState<'run' | 'flash' | 'done'>('run')
  const [charX, setCharX] = useState(direction === 'forward' ? 10 : 90)

  useEffect(() => {
    // Character runs across screen
    const runTimeout = setTimeout(() => {
      setPhase('flash')
      setTimeout(() => {
        setPhase('done')
        onComplete()
      }, 200)
    }, 700)

    // Animate char X
    const start = direction === 'forward' ? 10 : 90
    const end = direction === 'forward' ? 110 : -20
    let progress = 0
    const anim = setInterval(() => {
      progress += 0.05
      setCharX(start + (end - start) * Math.min(progress, 1))
      if (progress >= 1) clearInterval(anim)
    }, 20)

    return () => {
      clearTimeout(runTimeout)
      clearInterval(anim)
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 900,
      pointerEvents: 'none',
    }}>
      {/* Flash effect */}
      {phase === 'flash' && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(0,245,255,0.15)',
          animation: 'fadeInScale 0.2s ease-out',
        }} />
      )}

      {/* Running character — unique neon-ninja mascot */}
      <div style={{
        position: 'absolute',
        bottom: '30%',
        left: `${charX}%`,
        transition: 'none',
        transform: direction === 'back' ? 'scaleX(-1)' : 'none',
      }}>
        <svg width="60" height="80" viewBox="0 0 60 80">
          <defs>
            <filter id="charGlow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {/* Body — neon ninja silhouette */}
          {/* Head with visor */}
          <ellipse cx="30" cy="14" rx="10" ry="12" fill="#041030" stroke="#00f5ff" strokeWidth="1.5" filter="url(#charGlow)"/>
          <rect x="20" y="11" width="20" height="6" rx="3" fill="rgba(0,245,255,0.15)" stroke="#ff006e" strokeWidth="1"/>
          {/* Visor glow */}
          <rect x="22" y="12" width="16" height="4" rx="2" fill="rgba(255,0,110,0.3)"/>

          {/* Torso */}
          <path d="M22 24 L38 24 L40 50 L20 50 Z" fill="#041030" stroke="#00f5ff" strokeWidth="1.2" filter="url(#charGlow)"/>

          {/* Neon chest stripe */}
          <line x1="24" y1="30" x2="36" y2="30" stroke="#8338ec" strokeWidth="2" filter="url(#charGlow)"/>
          <line x1="24" y1="36" x2="36" y2="36" stroke="rgba(131,56,236,0.5)" strokeWidth="1"/>

          {/* Cape / scarf */}
          <path d="M20 26 Q10 35 14 48" fill="none" stroke="rgba(255,0,110,0.6)" strokeWidth="3" filter="url(#charGlow)"/>

          {/* Left arm */}
          <path d="M22 28 L12 38 L15 42" fill="none" stroke="#00f5ff" strokeWidth="2.5" filter="url(#charGlow)"/>
          {/* Right arm (forward) */}
          <path d="M38 28 L48 34 L44 38" fill="none" stroke="#00f5ff" strokeWidth="2.5" filter="url(#charGlow)"/>

          {/* Legs running */}
          <path d="M24 50 L18 65 L22 68" fill="none" stroke="#00f5ff" strokeWidth="2.5" filter="url(#charGlow)"/>
          <path d="M36 50 L42 60 L46 56" fill="none" stroke="#00f5ff" strokeWidth="2.5" filter="url(#charGlow)"/>

          {/* Feet */}
          <ellipse cx="21" cy="69" rx="6" ry="3" fill="rgba(0,245,255,0.4)" filter="url(#charGlow)"/>
          <ellipse cx="46" cy="56" rx="6" ry="3" fill="rgba(0,245,255,0.4)" filter="url(#charGlow)"/>

          {/* Speed lines */}
          <line x1="0" y1="35" x2="10" y2="35" stroke="rgba(0,245,255,0.3)" strokeWidth="1"/>
          <line x1="0" y1="42" x2="8" y2="42" stroke="rgba(131,56,236,0.3)" strokeWidth="0.8"/>
          <line x1="2" y1="49" x2="12" y2="49" stroke="rgba(255,0,110,0.2)" strokeWidth="0.6"/>
        </svg>

        {/* Ground sparks */}
        <div style={{
          position: 'absolute', bottom: '-4px', left: '10px',
          width: '40px', height: '4px',
          background: 'linear-gradient(90deg, #8338ec, #00f5ff, transparent)',
          borderRadius: '2px',
          filter: 'blur(2px)',
        }} />
      </div>

      {/* Platform / bridge the character runs on */}
      <div style={{
        position: 'absolute', bottom: '30%', left: 0, right: 0,
        height: '3px',
        background: `linear-gradient(90deg, 
          rgba(131,56,236,0.2), 
          rgba(0,245,255,0.4) ${charX}%, 
          rgba(0,245,255,0.1)
        )`,
        boxShadow: '0 0 10px rgba(0,245,255,0.2)',
      }} />
    </div>
  )
}
