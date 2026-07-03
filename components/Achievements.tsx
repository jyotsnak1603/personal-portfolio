'use client'
import { useState, useEffect } from 'react'
import { useTheme } from './ThemeContext'

// ── HackerRank Badges (hexagon style like the real site)
const hrBadges = [
  { name:'Python',     stars:5, color:'255,190,11',  icon:'🐍', max:5 },
  { name:'SQL',        stars:5, color:'0,200,83',    icon:'🗄️', max:5 },
  { name:'C',          stars:4, color:'100,160,255', icon:'C',  max:5 },
  { name:'Java',       stars:3, color:'220,100,30',  icon:'☕', max:5 },
]

// ── HackerRank Skill Certifications
const hrCerts = [
  { name:'SQL (Advanced)',       color:'0,200,83',    level:'ADVANCED',     icon:'🗄️' },
  { name:'SQL (Intermediate)',   color:'0,200,83',    level:'INTERMEDIATE', icon:'🗄️' },
  { name:'SQL (Basic)',          color:'0,200,83',    level:'BASIC',        icon:'🗄️' },
  { name:'Problem Solving',      color:'0,160,255',   level:'BASIC',        icon:'🧩' },
  { name:'CSS',                  color:'255,100,100', level:'BASIC',        icon:'🎨' },
  { name:'Software Engineer',    color:'100,130,255', level:'ROLE',         icon:'💻' },
]

// ── Platform Achievements (CodeChef + Hackathons)
const competitive = [
  {
    icon:'🌟', title:'GSSoC 2026 Contributor',  platform:'Open Source',
    date:'May 2026', color:'255,190,11',
    desc:'Selected as an open-source contributor for GirlScript Summer of Code 2026.',
  },
  {
    icon:'🥈', title:'Problem Solver Silver',  platform:'CodeChef',
    date:'Jan 2026', color:'0,245,255',
    desc:'Earned by consistently solving competitive programming challenges.',
  },
  {
    icon:'💯', title:'250+ Problems Solved',    platform:'CodeChef',
    date:'Feb 2026', color:'255,0,110',
    desc:'Solved 250+ problems across difficulty levels on CodeChef and LeetCode.',
  },
  {
    icon:'⚡', title:'BinaryBlitz Hackathon',   platform:'Participated',
    date:'Mar 2024', color:'131,56,236',
    desc:'Fast-paced team hackathon — 24 hours of code and pressure.',
  },
  {
    icon:'🏆', title:'Code-A-Haunt 3.0',        platform:'CodingBlocks LPU',
    date:'Mar 2026', color:'6,255,165',
    desc:'National-Level Inter-University Hackathon. Showcased exceptional skills.',
  },
]

// ── Other Certifications
const otherCerts = [
  { icon:'☁️', title:'Cloud Computing',    issuer:'NPTEL – IIT Kharagpur', date:'Apr 2025', color:'0,245,255',  badge:'NPTEL'      },
  { icon:'☕', title:'Java Programming',   issuer:'iamneo',                 date:'Apr 2025', color:'255,120,0',  badge:'IAMNEO'     },
  { icon:'🏆', title:'Code-A-Haunt 3.0',  issuer:'CodingBlocks LPU',       date:'Mar 2026', color:'131,56,236', badge:'NATIONAL'   },
]

// ── Star row
function Stars({ count, max, color }: { count:number; max:number; color:string }) {
  return (
    <div style={{ display:'flex', gap:'3px', justifyContent:'center', marginTop:'6px' }}>
      {Array.from({length:max}).map((_,i) => (
        <div key={i} style={{
          width:'10px', height:'10px',
          clipPath:'polygon(50% 0%,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)',
          background: i < count ? `rgb(${color})` : 'rgba(255,255,255,0.12)',
          boxShadow: i < count ? `0 0 5px rgba(${color},0.6)` : 'none',
          transition:'all 0.3s',
        }}/>
      ))}
    </div>
  )
}

// ── Hexagon badge
function HexBadge({ badge, hovered, onEnter, onLeave, visible, idx }:
  { badge:typeof hrBadges[0]; hovered:boolean; onEnter:()=>void; onLeave:()=>void; visible:boolean; idx:number }) {
  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{
        display:'flex', flexDirection:'column', alignItems:'center', gap:'8px',
        cursor:'none',
        transform: visible ? (hovered ? 'translateY(-8px) scale(1.08)' : 'translateY(0) scale(1)') : 'translateY(24px) scale(0.9)',
        opacity: visible ? 1 : 0,
        transition:`all 0.4s ease ${idx*0.08}s`,
      }}
    >
      {/* Hexagon */}
      <div style={{
        position:'relative',
        width:'90px', height:'90px',
        display:'flex', alignItems:'center', justifyContent:'center',
      }}>
        {/* SVG hex shape */}
        <svg width="90" height="90" viewBox="0 0 90 90" style={{position:'absolute',inset:0}}>
          <polygon
            points="45,4 82,23 82,67 45,86 8,67 8,23"
            fill={hovered ? `rgba(${badge.color},0.18)` : `rgba(${badge.color},0.08)`}
            stroke={`rgba(${badge.color},${hovered?'0.9':'0.45'})`}
            strokeWidth="2"
            style={{
              filter: hovered ? `drop-shadow(0 0 8px rgba(${badge.color},0.6))` : 'none',
              transition:'all 0.3s',
            }}
          />
        </svg>
        {/* icon */}
        <div style={{
          position:'absolute', zIndex:1, top:'50%', left:'50%', transform:'translate(-50%, -50%)',
          fontSize: badge.icon === 'C' ? '1.6rem' : '1.8rem',
          fontFamily: badge.icon === 'C' ? 'Orbitron,monospace' : 'inherit',
          fontWeight: badge.icon === 'C' ? 900 : 'normal',
          color: badge.icon === 'C' ? `rgb(${badge.color})` : 'inherit',
          filter: hovered ? `drop-shadow(0 0 6px rgba(${badge.color},0.8))` : 'none',
          transition:'filter 0.3s',
        }}>
          {badge.icon}
        </div>
      </div>

      {/* Name */}
      <div style={{
        fontFamily:'Orbitron,monospace', fontSize:'0.92rem', fontWeight:700,
        color: hovered ? `rgb(${badge.color})` : 'rgba(255,255,255,0.8)',
        letterSpacing:'1px', transition:'color 0.3s',
      }}>{badge.name}</div>

      {/* Stars */}
      <Stars count={badge.stars} max={badge.max} color={badge.color}/>

      {/* level label */}
      <div style={{
        fontFamily:'Orbitron,monospace', fontSize:'1rem', letterSpacing:'2px',
        color:`rgba(${badge.color},0.55)`, marginTop:'-4px',
      }}>
        {'★'.repeat(badge.stars)} / {badge.max}
      </div>
    </div>
  )
}

export default function Achievements() {
  const { colors } = useTheme()
  const [visible, setVisible]       = useState(false)
  const [badgeHov, setBadgeHov]     = useState<number|null>(null)
  const [certHov, setCertHov]       = useState<number|null>(null)
  const [compHov, setCompHov]       = useState<number|null>(null)
  const [otherHov, setOtherHov]     = useState<number|null>(null)

  useEffect(() => { setTimeout(() => setVisible(true), 100) }, [])

  const divider = (label: string, color = '0,245,255') => (
    <div style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'22px' }}>
      <div style={{ flex:1, height:'1px', background:`linear-gradient(90deg,rgba(${color},0.25),transparent)` }}/>
      <div style={{ fontFamily:'Orbitron,monospace', fontSize:'1.1rem', letterSpacing:'4px', color:`rgba(${color},0.6)`, whiteSpace:'nowrap' }}>
        ◈ {label}
      </div>
      <div style={{ flex:1, height:'1px', background:`linear-gradient(270deg,rgba(${color},0.25),transparent)` }}/>
    </div>
  )

  return (
    <div className="section-wrap">
      <div style={{ width:'100%', maxWidth:'1050px', zIndex:10 }}>

        {/* Header */}
        <div style={{ textAlign:'center', marginBottom:'44px' }}>
          <div className="level-badge">LEVEL 04 — BADGES EARNED</div>
          <h2 className="section-title neon-green">ACHIEVEMENTS</h2>
          <p style={{ color:colors.textMuted, fontFamily:'Rajdhani,sans-serif', letterSpacing:'2px', fontSize:'1.1rem' }}>
            EVERY BADGE. EVERY CERT. EVERY WIN.
          </p>
        </div>

        {/* ══ COMPETITIVE ACHIEVEMENTS ══ */}
        <div style={{ marginBottom:'52px' }}>
          {divider('OPEN SOURCE & COMPETITIVE', '255,190,11')}

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px, 1fr))', gap:'12px' }}>
            {competitive.map((ach, i) => (
              <div
                key={i}
                onMouseEnter={() => setCompHov(i)}
                onMouseLeave={() => setCompHov(null)}
                style={{
                  background: compHov===i ? `rgba(${ach.color},0.09)` : 'rgba(255,255,255,0.03)',
                  border:`1px solid rgba(${ach.color},${compHov===i?'0.6':'0.2'})`,
                  padding:'20px 18px',
                  transform: visible ? (compHov===i ? 'translateY(-5px)' : 'translateY(0)') : 'translateY(24px)',
                  opacity: visible ? 1 : 0,
                  transition:`all 0.35s ease ${i*0.08}s`,
                  clipPath:'polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)',
                  boxShadow: compHov===i ? `0 0 24px rgba(${ach.color},0.2)` : 'none',
                  cursor:'none',
                }}
              >
                {/* icon ring */}
                <div style={{
                  width:'52px', height:'52px', borderRadius:'50%',
                  background:`rgba(${ach.color},0.1)`,
                  border:`2px solid rgba(${ach.color},${compHov===i?'0.7':'0.3'})`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:'1.4rem', marginBottom:'12px',
                  boxShadow: compHov===i ? `0 0 16px rgba(${ach.color},0.4)` : 'none',
                  transition:'all 0.3s',
                }}>{ach.icon}</div>

                <div style={{
                  fontFamily:'Orbitron,monospace', fontSize:'0.92rem', fontWeight:700,
                  color:`rgb(${ach.color})`, letterSpacing:'0.5px', marginBottom:'4px', lineHeight:1.4,
                }}>{ach.title}</div>

                <div style={{ fontFamily:'Rajdhani,sans-serif', fontSize:'1.05rem', color:colors.textMuted, marginBottom:'6px' }}>
                  {ach.platform}
                </div>

                {compHov===i && (
                  <div style={{
                    fontFamily:'Rajdhani,sans-serif', fontSize:'1rem',
                    color:colors.textMuted, lineHeight:1.6, marginBottom:'8px',
                    animation:'fadeInScale 0.25s ease-out',
                  }}>{ach.desc}</div>
                )}

                <div style={{
                  fontFamily:'Orbitron,monospace', fontSize:'1.05rem',
                  letterSpacing:'2px', color:`rgba(${ach.color},0.5)`,
                }}>{ach.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ══ HACKERRANK BADGES ══ */}
        <div style={{ marginBottom:'52px' }}>
          {divider('HACKERRANK BADGES', '0,200,83')}

          {/* HackerRank branding strip */}
          <div style={{
            display:'flex', alignItems:'center', gap:'10px',
            marginBottom:'28px', padding:'10px 18px',
            background:'rgba(0,200,83,0.05)',
            border:'1px solid rgba(0,200,83,0.15)',
            clipPath:'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
          }}>
            <div style={{
              width:'28px', height:'28px', borderRadius:'6px',
              background:'rgba(0,200,83,0.15)', border:'1px solid rgba(0,200,83,0.35)',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:'1rem',
            }}>⚡</div>
            <div>
              <div style={{ fontFamily:'Orbitron,monospace', fontSize:'1.15rem', letterSpacing:'2px', color:'rgba(0,200,83,0.8)' }}>HACKERRANK</div>
              <div style={{ fontFamily:'Rajdhani,sans-serif', fontSize:'1rem', color:colors.textMuted }}>Skill badges earned through verified challenges</div>
            </div>
            <a href="https://www.hackerrank.com/profile/jyotsnak1603" target="_blank" rel="noopener noreferrer" style={{
              marginLeft:'auto', fontFamily:'Orbitron,monospace', fontSize:'1.05rem',
              letterSpacing:'1px', padding:'5px 12px',
              border:'1px solid rgba(0,200,83,0.35)', color:'rgba(0,200,83,0.8)',
              background:'rgba(0,200,83,0.08)', textDecoration:'none', cursor:'none',
              clipPath:'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)',
            }}>VIEW PROFILE ↗</a>
          </div>

          {/* Hexagon badges row */}
          <div style={{ display:'flex', gap:'32px', justifyContent:'center', flexWrap:'wrap' }}>
            {hrBadges.map((b, i) => (
              <HexBadge key={i} badge={b} idx={i} visible={visible}
                hovered={badgeHov===i}
                onEnter={()=>setBadgeHov(i)}
                onLeave={()=>setBadgeHov(null)}
              />
            ))}
          </div>
        </div>

        {/* ══ HACKERRANK SKILL CERTS ══ */}
        <div style={{ marginBottom:'52px' }}>
          {divider('HACKERRANK SKILL CERTIFICATIONS', '0,200,83')}

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(170px, 1fr))', gap:'10px' }}>
            {hrCerts.map((c, i) => (
              <div
                key={i}
                onMouseEnter={() => setCertHov(i)}
                onMouseLeave={() => setCertHov(null)}
                style={{
                  position:'relative', overflow:'hidden',
                  background: certHov===i ? `rgba(${c.color},0.1)` : 'rgba(0,200,83,0.04)',
                  border:`1px solid rgba(${c.color},${certHov===i?'0.6':'0.2'})`,
                  padding:'16px 14px',
                  transform: visible ? (certHov===i ? 'translateY(-4px)' : 'translateY(0)') : 'translateY(20px)',
                  opacity: visible ? 1 : 0,
                  transition:`all 0.35s ease ${i*0.07}s`,
                  clipPath:'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
                  boxShadow: certHov===i ? `0 0 20px rgba(${c.color},0.18)` : 'none',
                  cursor:'none',
                }}
              >
                {/* top line */}
                <div style={{
                  position:'absolute', top:0, left:0, right:0, height:'2px',
                  background:`linear-gradient(90deg,transparent,rgb(${c.color}),transparent)`,
                  opacity: certHov===i ? 1 : 0.4,
                }}/>

                {/* verified ribbon top-right */}
                <div style={{
                  position:'absolute', top:'8px', right:'8px',
                  fontFamily:'Orbitron,monospace', fontSize:'0.68rem', letterSpacing:'1px',
                  padding:'2px 6px',
                  background:'rgba(0,200,83,0.15)',
                  border:'1px solid rgba(0,200,83,0.3)',
                  color:'#06ffa5',
                }}>✓ VERIFIED</div>

                {/* icon */}
                <div style={{ fontSize:'1.5rem', marginBottom:'10px' }}>{c.icon}</div>

                {/* name */}
                <div style={{
                  fontFamily:'Orbitron,monospace', fontSize:'0.88rem', fontWeight:700,
                  color:'white', letterSpacing:'0.5px', lineHeight:1.3, marginBottom:'6px',
                }}>{c.name}</div>

                {/* level badge */}
                <div style={{
                  display:'inline-block',
                  fontFamily:'Orbitron,monospace', fontSize:'1rem', letterSpacing:'2px',
                  padding:'2px 8px',
                  background:`rgba(${c.color},0.12)`,
                  border:`1px solid rgba(${c.color},0.3)`,
                  color:`rgb(${c.color})`,
                  clipPath:'polygon(3px 0%,100% 0%,calc(100% - 3px) 100%,0% 100%)',
                }}>{c.level}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ══ OTHER CERTIFICATIONS ══ */}
        <div>
          {divider('OTHER CERTIFICATIONS', '0,245,255')}

          {/* ── NPTEL FEATURED CARD ── */}
          <div
            onMouseEnter={() => setOtherHov(99)}
            onMouseLeave={() => setOtherHov(null)}
            style={{
              position:'relative', overflow:'hidden', marginBottom:'14px',
              background: otherHov===99
                ? 'rgba(0,245,255,0.07)'
                : 'linear-gradient(135deg, rgba(0,245,255,0.05) 0%, rgba(4,16,48,0.8) 100%)',
              border:'1px solid rgba(0,245,255,0.35)',
              padding:'0',
              transform: visible ? (otherHov===99 ? 'translateY(-3px)' : 'translateY(0)') : 'translateY(20px)',
              opacity: visible ? 1 : 0,
              transition:'all 0.4s ease',
              clipPath:'polygon(12px 0%,100% 0%,calc(100% - 12px) 100%,0% 100%)',
              boxShadow: otherHov===99
                ? '0 0 40px rgba(0,245,255,0.2), 0 0 80px rgba(0,245,255,0.06)'
                : '0 0 20px rgba(0,245,255,0.08)',
              cursor:'none',
            }}
          >
            {/* animated top border glow */}
            <div style={{
              position:'absolute', top:0, left:0, right:0, height:'2px',
              background:'linear-gradient(90deg, transparent, #00f5ff, rgba(131,56,236,0.8), #00f5ff, transparent)',
              animation:'neonFlicker 3s infinite',
            }}/>

            {/* content */}
            <div style={{ display:'flex', alignItems:'center', gap:'24px', padding:'24px 28px' }}>

              {/* big icon */}
              <div style={{
                width:'72px', height:'72px', borderRadius:'14px', flexShrink:0,
                background:'rgba(0,245,255,0.1)',
                border:'2px solid rgba(0,245,255,0.4)',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:'2rem',
                boxShadow: otherHov===99
                  ? '0 0 24px rgba(0,245,255,0.45), inset 0 0 12px rgba(0,245,255,0.1)'
                  : '0 0 12px rgba(0,245,255,0.2)',
                transition:'box-shadow 0.3s',
              }}>☁️</div>

              {/* text block */}
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:'flex', alignItems:'center', gap:'10px', flexWrap:'wrap', marginBottom:'6px' }}>
                  <div style={{
                    fontFamily:'Orbitron,monospace', fontSize:'1.15rem', fontWeight:900,
                    color:'#00f5ff', letterSpacing:'1px',
                    textShadow:'0 0 14px rgba(0,245,255,0.80)',
                  }}>Cloud Computing</div>

                  {/* tag pills */}
                  {['PROCTORED', 'GOVT. PAPER', 'IIT KHARAGPUR'].map(tag => (
                    <div key={tag} style={{
                      fontFamily:'Orbitron,monospace', fontSize:'1rem', letterSpacing:'2px',
                      padding:'3px 9px',
                      border: tag === 'GOVT. PAPER'
                        ? '1px solid rgba(255,190,11,0.80)'
                        : '1px solid rgba(0,245,255,0.3)',
                      color: tag === 'GOVT. PAPER' ? '#ffbe0b' : 'rgba(0,245,255,0.75)',
                      background: tag === 'GOVT. PAPER'
                        ? 'rgba(255,190,11,0.08)'
                        : 'rgba(0,245,255,0.06)',
                      clipPath:'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)',
                      animation: tag === 'GOVT. PAPER' ? 'neonFlicker 4s infinite' : 'none',
                    }}>{tag}</div>
                  ))}
                </div>

                <div style={{
                  fontFamily:'Rajdhani,sans-serif', fontSize:'1.15rem',
                  color:'rgba(255,255,255,0.82)', marginBottom:'10px',
                }}>
                  NPTEL – IIT Kharagpur &nbsp;·&nbsp; Ministry of Education, Govt. of India &nbsp;·&nbsp; Apr 2025
                </div>

                <div style={{
                  fontFamily:'Rajdhani,sans-serif', fontSize:'1.1rem',
                  color:'rgba(255,255,255,0.72)', lineHeight:1.6,
                }}>
                  Completed under the National Programme on Technology Enhanced Learning — a joint initiative by IITs and IISc, funded by the Ministry of Education. Passed a proctored, government-certified examination.
                </div>
              </div>

              {/* right: NPTEL badge */}
              <div style={{
                flexShrink:0, textAlign:'center',
                display:'flex', flexDirection:'column', alignItems:'center', gap:'6px',
              }}>
                <div style={{
                  width:'56px', height:'56px', borderRadius:'50%',
                  background:'rgba(0,245,255,0.1)',
                  border:'2px solid rgba(0,245,255,0.4)',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  boxShadow:'0 0 14px rgba(0,245,255,0.3)',
                }}>
                  <div style={{
                    fontFamily:'Orbitron,monospace', fontSize:'1.15rem', fontWeight:900,
                    color:'#00f5ff', letterSpacing:'1px', textAlign:'center', lineHeight:1.2,
                  }}>NPTEL</div>
                </div>
                <div style={{
                  fontFamily:'Orbitron,monospace', fontSize:'0.7rem',
                  letterSpacing:'2px', color:'rgba(0,245,255,0.75)',
                }}>CERTIFIED</div>
              </div>
            </div>
          </div>

          {/* ── remaining certs (Java + Code-A-Haunt) ── */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px, 1fr))', gap:'12px' }}>
            {otherCerts.slice(1).map((cert, i) => (
              <div
                key={i}
                onMouseEnter={() => setOtherHov(i)}
                onMouseLeave={() => setOtherHov(null)}
                style={{
                  position:'relative', overflow:'hidden',
                  background: otherHov===i ? `rgba(${cert.color},0.08)` : 'rgba(255,255,255,0.03)',
                  border:`1px solid rgba(${cert.color},${otherHov===i?'0.55':'0.18'})`,
                  padding:'18px',
                  transform: visible ? (otherHov===i ? 'translateY(-4px)' : 'translateY(0)') : 'translateX(20px)',
                  opacity: visible ? 1 : 0,
                  transition:`all 0.4s ease ${i*0.1}s`,
                  clipPath:'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
                  boxShadow: otherHov===i ? `0 0 22px rgba(${cert.color},0.18)` : 'none',
                  cursor:'none',
                }}
              >
                <div style={{
                  position:'absolute', top:0, left:0, right:0, height:'2px',
                  background:`linear-gradient(90deg,transparent,rgb(${cert.color}),transparent)`,
                  opacity: otherHov===i ? 1 : 0.3,
                }}/>
                <div style={{
                  position:'absolute', top:'10px', right:'10px',
                  fontFamily:'Orbitron,monospace', fontSize:'0.7rem', letterSpacing:'2px',
                  padding:'2px 7px',
                  background:`rgba(${cert.color},0.12)`,
                  border:`1px solid rgba(${cert.color},0.3)`,
                  color:`rgba(${cert.color},0.8)`,
                  clipPath:'polygon(3px 0%,100% 0%,calc(100% - 3px) 100%,0% 100%)',
                }}>{cert.badge}</div>
                <div style={{
                  width:'48px', height:'48px', borderRadius:'10px',
                  background:`rgba(${cert.color},0.1)`, border:`1px solid rgba(${cert.color},0.28)`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:'1.5rem', marginBottom:'12px',
                  boxShadow: otherHov===i ? `0 0 14px rgba(${cert.color},0.3)` : 'none',
                }}>{cert.icon}</div>
                <div style={{
                  fontFamily:'Orbitron,monospace', fontSize:'0.92rem', fontWeight:700,
                  color:'white', letterSpacing:'0.5px', marginBottom:'4px',
                }}>{cert.title}</div>
                <div style={{ fontFamily:'Rajdhani,sans-serif', fontSize:'1.05rem', color:colors.textMuted, marginBottom:'10px' }}>
                  {cert.issuer}
                </div>
                <div style={{ fontFamily:'Orbitron,monospace', fontSize:'1.05rem', letterSpacing:'2px', color:`rgba(${cert.color},0.6)` }}>
                  {cert.date}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}