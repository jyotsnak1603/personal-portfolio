'use client'
import { useState, useEffect } from 'react'
import { useTheme } from './ThemeContext'

const cards = [
  {
    icon: '📍',
    title: 'Where I Come From',
    color: '0,245,255',
    short: 'Sikar, Rajasthan',
    story: `I grew up in Sikar — a city in Rajasthan known more for its coaching centres and exam culture than tech. Everyone around me was preparing for government jobs or engineering entrance exams. I was doing the same, until I wasn't. I chose to move north to Punjab and build something different. Leaving home at 18 to start college was scary. But Sikar taught me one thing that no university can — how to be resilient when nothing comes easy.`,
  },
  {
    icon: '👨‍👩‍👧',
    title: 'My People',
    color: '255,0,110',
    short: 'Family-first, always',
    story: `I come from a middle-class family that believed in education above everything. My parents didn't understand what "full stack developer" meant — and they still don't, fully — but they supported every step anyway. That kind of quiet, unconditional belief is a rare gift. I code for myself, but I build for them too. Every project I ship is a small way of saying "it was worth it."`,
  },
  {
    icon: '🎓',
    title: 'Why Computer Science',
    color: '131,56,236',
    short: 'Curiosity, not a plan',
    story: `Honestly? I didn't have a grand plan. I chose CSE because it felt like the field with the most doors open. What I didn't expect was to actually fall in love with it. The moment I wrote my first Python script and it did exactly what I told it to — that feeling of control, of creation, of making something from nothing — I've been chasing it ever since. CS wasn't a backup plan. It became my calling.`,
  },
  {
    icon: '🧠',
    title: 'How I Think',
    color: '255,190,11',
    short: 'Builder by instinct',
    story: `I am someone who gets bored very quickly with theory alone. I learn by building. I understand things by breaking them. When I encounter a concept, my first thought is always "okay, but what can I make with this?" That's probably why I've built more projects than I've finished courses. I'm not a perfect student — but I am a genuinely curious one. And I think curiosity compounds faster than grades do.`,
  },
  {
    icon: '🌙',
    title: 'What I Do After Dark',
    color: '6,255,165',
    short: 'Late nights, big ideas',
    story: `Some of my best thinking happens after midnight. That's not a flex — it's just true. When the campus goes quiet, I open my laptop and the noise in my head quiets too. I'll stay up debugging something that "should work" at 1 AM not because I have to, but because I genuinely can't leave it unfinished. I also love music while coding — lo-fi on repeat, sometimes Punjabi beats, occasionally something completely random that sets the right mood.`,
  },
  {
    icon: '🔭',
    title: 'What Drives Me',
    color: '0,245,255',
    short: 'Real problems, real people',
    story: `I want to build things that matter to people who aren't developers. That's the north star. Not cool demos. Not GitHub stars. Real people using something I built to solve a real problem. ArogyaCheck was about rural healthcare access. StudyAI was about students who couldn't afford tutors. Every time I start a project, I ask: who does this help? If the answer is "just me," I rethink it. Technology is most powerful when it serves people who didn't ask for it — because they didn't know it was possible.`,
  },
]

export default function JourneySection() {
  const { colors } = useTheme()
  const [visible, setVisible]   = useState(false)
  const [active, setActive]     = useState<number|null>(null)

  useEffect(() => { setTimeout(() => setVisible(true), 100) }, [])

  return (
    <div style={{
      minHeight:'100vh', display:'flex', flexDirection:'column',
      alignItems:'center', justifyContent:'center',
      padding:'80px 20px 100px',
      background:'transparent',
    }}>
      <div style={{width:'100%', maxWidth:'960px', zIndex:10}}>

        {/* ── Header ── */}
        <div style={{textAlign:'center', marginBottom:'52px'}}>
          <div className="level-badge">GET TO KNOW ME</div>
          <h2 className="section-title" style={{color:colors.accent1, textShadow:`0 0 20px ${colors.accent1}`}}>
            MY STORY
          </h2>
          <p style={{fontFamily:'Rajdhani,sans-serif', fontSize:'1.1rem', letterSpacing:'2px', color:colors.textMuted, marginTop:'8px'}}>
            BEYOND THE RESUME — THIS IS WHO I AM.
          </p>
        </div>

        {/* ── Cards grid ── */}
        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))',
          gap:'16px',
          marginBottom:'48px',
        }}>
          {cards.map((card, i) => (
            <div
              key={i}
              onClick={() => setActive(active===i ? null : i)}
              role="button"
              aria-expanded={active===i}
              aria-label={`Story card: ${card.title}. Click to ${active===i ? 'collapse' : 'expand'}.`}
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setActive(active===i ? null : i) }}
              style={{
                background: active===i ? `rgba(${card.color},0.08)` : colors.surface,
                border: `1px solid rgba(${card.color},${active===i ? '0.45' : '0.18'})`,
                padding:'22px',
                cursor:'none',
                transition:'all 0.35s ease',
                boxShadow: active===i ? `0 0 28px rgba(${card.color},0.15)` : 'none',
                clipPath:'polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)',
                transform: visible
                  ? (active===i ? 'translateY(-3px)' : 'translateY(0)')
                  : 'translateY(24px)',
                opacity: visible ? 1 : 0,
                transitionDelay: `${i * 0.06}s`,
              }}
            >
              {/* Card header */}
              <div style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'10px'}}>
                <div style={{
                  width:'42px', height:'42px', borderRadius:'10px', flexShrink:0,
                  background:`rgba(${card.color},0.12)`,
                  border:`1px solid rgba(${card.color},0.3)`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:'1.2rem',
                  boxShadow: active===i ? `0 0 12px rgba(${card.color},0.3)` : 'none',
                  transition:'box-shadow 0.3s',
                }}>
                  {card.icon}
                </div>
                <div>
                  <div style={{
                    fontFamily:'Orbitron,monospace', fontSize:'1.1rem',
                    fontWeight:700, color:`rgb(${card.color})`,
                    letterSpacing:'1px', marginBottom:'2px',
                  }}>
                    {card.title}
                  </div>
                  <div style={{
                    fontFamily:'Rajdhani,sans-serif', fontSize:'1rem',
                    color:colors.textMuted, letterSpacing:'1px',
                  }}>
                    {card.short}
                  </div>
                </div>
                {/* expand arrow */}
                <div style={{
                  marginLeft:'auto',
                  fontFamily:'Orbitron,monospace', fontSize:'0.5rem',
                  color:`rgba(${card.color},0.5)`,
                  padding:'3px 8px',
                  border:`1px solid rgba(${card.color},0.2)`,
                  background:`rgba(${card.color},0.06)`,
                  transition:'all 0.25s',
                  flexShrink:0,
                }}>
                  {active===i ? '▲' : '▼'}
                </div>
              </div>

              {/* Story — expanded */}
              {active===i && (
                <div style={{
                  paddingTop:'14px',
                  borderTop:`1px solid rgba(${card.color},0.18)`,
                  fontFamily:'Rajdhani,sans-serif',
                  fontSize:'1.1rem', lineHeight:1.82,
                  color:colors.text,
                  letterSpacing:'0.3px',
                  animation:'fadeInScale 0.3s ease-out',
                }}>
                  {card.story}
                </div>
              )}

              {/* Preview text when collapsed */}
              {active!==i && (
                <div style={{
                  fontFamily:'Rajdhani,sans-serif',
                  fontSize:'1.1rem', lineHeight:1.6,
                  color:colors.textMuted,
                  overflow:'hidden',
                  display:'-webkit-box',
                  WebkitLineClamp:2,
                  WebkitBoxOrient:'vertical' as 'vertical',
                }}>
                  {card.story}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ── Quote block ── */}
        <div style={{
          padding:'28px 36px',
          background:`rgba(${colors.accent1==='#00f5ff'?'0,245,255':'167,139,250'},0.04)`,
          border:`1px solid rgba(${colors.accent1==='#00f5ff'?'0,245,255':'167,139,250'},0.18)`,
          clipPath:'polygon(16px 0%,100% 0%,calc(100% - 16px) 100%,0% 100%)',
          textAlign:'center',
          position:'relative',
          overflow:'hidden',
        }}>
          {/* quote mark decoration */}
          <div style={{
            position:'absolute', top:'-10px', left:'24px',
            fontFamily:'Georgia,serif', fontSize:'6rem',
            color:`rgba(${colors.accent1==='#00f5ff'?'0,245,255':'167,139,250'},0.07)`,
            lineHeight:1, pointerEvents:'none',
          }}>"</div>

          <p style={{
            fontFamily:'Rajdhani,sans-serif',
            fontSize:'clamp(1rem,2vw,1.15rem)',
            lineHeight:1.85, color:colors.textMuted,
            letterSpacing:'0.5px',
            position:'relative', zIndex:1,
          }}>
            I'm a 21-year-old from a small city in Rajasthan who moved to Punjab to chase something bigger.
            I don't have all the answers. But I show up, I build, and I keep going.<br/>
            <span style={{color:colors.accent1, fontWeight:600, letterSpacing:'1px'}}>
              That's always been enough to get to the next chapter.
            </span>
          </p>
        </div>

      </div>
    </div>
  )
}