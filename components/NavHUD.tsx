'use client'

interface NavHUDProps {
  currentSection: number
  totalSections: number
  sectionNames: string[]
  onNext: () => void
  onBack: () => void
}

export default function NavHUD({ currentSection, totalSections, sectionNames, onNext, onBack }: NavHUDProps) {
  const progress = ((currentSection + 1) / totalSections) * 100

  return (
    <>
      {/* Progress bar */}
      <div className="progress-bar" style={{ width: `${progress}%` }} />

      {/* HUD top bar */}
      <div style={{
        position: 'fixed', top: '12px', left: '50%', transform: 'translateX(-50%)',
        zIndex: 500, display: 'flex', alignItems: 'center', gap: '12px',
        fontFamily: 'Orbitron, monospace', fontSize: '0.6rem', letterSpacing: '2px',
        color: 'rgba(0,245,255,0.6)',
      }}>
        <span>LEVEL {String(currentSection + 1).padStart(2, '0')}</span>
        <span style={{ color: 'rgba(255,255,255,0.2)' }}>◈</span>
        <span style={{ color: 'rgba(0,245,255,0.9)' }}>{sectionNames[currentSection]?.toUpperCase()}</span>
        <span style={{ color: 'rgba(255,255,255,0.2)' }}>◈</span>
        <span>{String(totalSections).padStart(2, '0')} TOTAL</span>
      </div>

      {/* Back button — always shown, section 0 goes back to intro */}
      <button
        onClick={onBack}
        className="game-btn game-btn-pink"
        style={{
          position: 'fixed', left: '24px', bottom: '40px',
          zIndex: 500, fontSize: '1rem', padding: '10px 22px',
        }}
      >
        ◀ BACK
      </button>

      {/* Next button */}
      {currentSection < totalSections - 1 && (
        <button
          onClick={onNext}
          className="game-btn"
          style={{
            position: 'fixed', right: '24px', bottom: '40px',
            zIndex: 500, fontSize: '1rem', padding: '10px 22px',
          }}
        >
          NEXT ▶
        </button>
      )}

      {/* Section dots */}
      <div style={{
        position: 'fixed', bottom: '48px', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', gap: '8px', zIndex: 500,
      }}>
        {Array.from({ length: totalSections }).map((_, i) => (
          <div key={i} style={{
            width: i === currentSection ? '20px' : '6px',
            height: '6px',
            borderRadius: '3px',
            background: i === currentSection ? '#00f5ff' : 'rgba(0,245,255,0.25)',
            boxShadow: i === currentSection ? '0 0 8px #00f5ff' : 'none',
            transition: 'all 0.3s ease',
          }} />
        ))}
      </div>
    </>
  )
}