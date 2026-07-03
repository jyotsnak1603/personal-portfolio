'use client'
import { useState, useEffect } from 'react'

const modules = [
  { icon: '🗄️', name: 'Advanced SQL', desc: 'Complex queries, optimization, indexing strategies', color: '0,245,255' },
  { icon: '⚙️', name: 'Stored Procedures', desc: 'PL/SQL blocks, cursors, exception handling', color: '131,56,236' },
  { icon: '🔗', name: 'Triggers & Automation', desc: 'Database triggers, automated workflows, audit logs', color: '255,0,110' },
  { icon: '🏗️', name: 'Database Design', desc: 'Normalization, ER diagrams, schema architecture', color: '255,190,11' },
  { icon: '🤖', name: 'EDA & Preprocessing', desc: 'Exploratory data analysis, feature engineering', color: '6,255,165' },
  { icon: '📈', name: 'ML Foundations', desc: 'Regression, classification, clustering models', color: '0,245,255' },
]

export default function Training() {
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    const p = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) { clearInterval(p); return 100 }
        return prev + 2
      })
    }, 20)
    return () => { clearTimeout(t); clearInterval(p) }
  }, [])

  return (
    <div className="section-wrap">
      <div style={{ width: '100%', maxWidth: '900px', zIndex: 10 }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="level-badge">LEVEL 03 — TRAINING ARC</div>
          <h2 className="section-title neon-yellow">TRAINING SCROLLS</h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Rajdhani', letterSpacing: '2px', fontSize: '0.9rem' }}>
            KNOWLEDGE FORGED THROUGH INTENSIVE STUDY
          </p>
        </div>

        {/* Main training card */}
        <div style={{
          background: 'rgba(255,190,11,0.04)',
          border: '1px solid rgba(255,190,11,0.3)',
          padding: '36px',
          marginBottom: '28px',
          clipPath: 'polygon(20px 0%, 100% 0%, calc(100% - 20px) 100%, 0% 100%)',
          boxShadow: '0 0 30px rgba(255,190,11,0.08)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <div style={{
                fontFamily: 'Orbitron, monospace',
                fontSize: '0.6rem',
                letterSpacing: '3px',
                color: '#ffbe0b',
                marginBottom: '10px',
              }}>
                🏆 BOOTCAMP CERTIFICATE
              </div>
              <h3 style={{
                fontFamily: 'Orbitron, monospace',
                fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
                fontWeight: 700,
                color: 'white',
                marginBottom: '8px',
                lineHeight: 1.3,
              }}>
                CodeQuery: The Ultimate<br/>PL/SQL & Data Science Bootcamp
              </h3>
              <div style={{
                fontFamily: 'Rajdhani',
                fontSize: '0.95rem',
                color: 'rgba(255,255,255,0.4)',
                letterSpacing: '2px',
              }}>
                Jun 2025 — Jul 2025 · 50 Hours
              </div>
            </div>

            {/* Completion badge */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
            }}>
              <div style={{
                width: '90px', height: '90px',
                borderRadius: '50%',
                border: '2px solid #ffbe0b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                background: 'rgba(255,190,11,0.08)',
                boxShadow: '0 0 20px rgba(255,190,11,0.3)',
                animation: 'float 3s ease-in-out infinite',
                position: 'relative',
              }}>
                <div style={{
                  fontFamily: 'Orbitron, monospace',
                  fontSize: '1.4rem',
                  fontWeight: 900,
                  color: '#ffbe0b',
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                }}>
                  {progress}%
                </div>
              </div>
              <div style={{
                fontFamily: 'Orbitron, monospace',
                fontSize: '0.5rem',
                letterSpacing: '2px',
                color: 'rgba(255,190,11,0.6)',
              }}>
                COMPLETED
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ marginTop: '24px' }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              fontFamily: 'Orbitron, monospace', fontSize: '0.55rem',
              color: 'rgba(255,190,11,0.6)', marginBottom: '8px', letterSpacing: '2px',
            }}>
              <span>TRAINING PROGRESS</span>
              <span>50 / 50 HOURS</span>
            </div>
            <div style={{
              height: '6px',
              background: 'rgba(255,190,11,0.1)',
              borderRadius: '3px',
              overflow: 'hidden',
            }}>
              <div style={{
                height: '100%',
                width: `${progress}%`,
                background: 'linear-gradient(90deg, rgba(255,190,11,0.5), #ffbe0b)',
                transition: 'width 0.1s',
                boxShadow: '0 0 10px rgba(255,190,11,0.5)',
              }} />
            </div>
          </div>
        </div>

        {/* Modules grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '14px',
        }}>
          {modules.map((mod, i) => (
            <div
              key={mod.name}
              style={{
                background: `rgba(${mod.color},0.04)`,
                border: `1px solid rgba(${mod.color},0.2)`,
                padding: '18px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '14px',
                transform: visible ? 'translateX(0)' : 'translateX(-20px)',
                opacity: visible ? 1 : 0,
                transition: `all 0.4s ease ${i * 0.08}s`,
                clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)',
              }}
            >
              <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>{mod.icon}</span>
              <div>
                <div style={{
                  fontFamily: 'Orbitron, monospace',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  color: `rgb(${mod.color})`,
                  letterSpacing: '1px',
                  marginBottom: '4px',
                }}>
                  {mod.name}
                </div>
                <div style={{
                  fontFamily: 'Rajdhani',
                  fontSize: '0.85rem',
                  color: 'rgba(255,255,255,0.4)',
                  lineHeight: 1.4,
                }}>
                  {mod.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Deliverable */}
        {/* What came out of this training */}
        <div style={{
          marginTop: '24px',
          padding: '20px 28px',
          background: 'rgba(6,255,165,0.05)',
          border: '1px solid rgba(6,255,165,0.25)',
          clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
        }}>
          {/* label */}
          <div style={{
            fontFamily: 'Orbitron, monospace', fontSize: '0.52rem',
            letterSpacing: '3px', color: '#06ffa5', marginBottom: '14px',
            display: 'flex', alignItems: 'center', gap: '8px',
          }}>
            <div style={{width:'6px',height:'6px',borderRadius:'50%',background:'#06ffa5',boxShadow:'0 0 6px #06ffa5'}}/>
            SHIPPED FROM THIS BOOTCAMP
          </div>

          {/* project row */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
            <div style={{
              width: '44px', height: '44px', flexShrink: 0, borderRadius: '10px',
              background: 'rgba(6,255,165,0.1)', border: '1px solid rgba(6,255,165,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.3rem',
            }}>📚</div>
            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: 'Orbitron, monospace', fontSize: '0.7rem', fontWeight: 700,
                color: '#ffffff', letterSpacing: '1px', marginBottom: '6px',
              }}>
                Research Publication Manager
              </div>
              <div style={{
                fontFamily: 'Rajdhani, sans-serif', fontSize: '0.9rem',
                color: 'rgba(255,255,255,0.82)', lineHeight: 1.65,
              }}>
                Every concept from this bootcamp — Oracle DB, PL/SQL triggers, stored procedures, EDA — went directly into this project. It wasn't a side build. It was the training in action, shipped as a real system used by 100+ faculty and students.
              </div>
              {/* tech tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '12px' }}>
                {['Oracle Database','PL/SQL','Streamlit','Plotly','Python'].map(t => (
                  <span key={t} style={{
                    fontFamily: 'Orbitron, monospace', fontSize: '0.48rem', letterSpacing: '1px',
                    padding: '3px 10px',
                    border: '1px solid rgba(6,255,165,0.28)',
                    color: 'rgba(6,255,165,0.75)',
                    background: 'rgba(6,255,165,0.06)',
                    clipPath: 'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)',
                  }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}