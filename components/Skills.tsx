'use client'
import { useState, useEffect } from 'react'
import { useTheme } from './ThemeContext'

const D = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

// 21 skills, no Java, vibrant colors
const ALL_SKILLS = [
  { n:'Python',     l:D+'/python/python-original.svg',           v:90, g:'Languages',  c:'#4FC3F7' },
  { n:'SQL',        l:D+'/mysql/mysql-original.svg',             v:88, g:'Languages',  c:'#00E5FF' },
  { n:'HTML5',      l:D+'/html5/html5-original.svg',             v:88, g:'Languages',  c:'#FF7043' },
  { n:'CSS3',       l:D+'/css3/css3-original.svg',               v:85, g:'Languages',  c:'#42A5F5' },
  { n:'JavaScript', l:D+'/javascript/javascript-original.svg',   v:78, g:'Languages',  c:'#FFD600' },
  { n:'Django',     l:D+'/django/django-plain.svg',              v:85, g:'Frameworks', c:'#00E676' },
  { n:'Next.js',    l:D+'/nextjs/nextjs-original.svg',           v:82, g:'Frameworks', c:'#ECEFF1' },
  { n:'Tailwind',   l:D+'/tailwindcss/tailwindcss-original.svg', v:80, g:'Frameworks', c:'#29B6F6' },
  { n:'Bootstrap',  l:D+'/bootstrap/bootstrap-original.svg',     v:78, g:'Frameworks', c:'#CE93D8' },
  { n:'Flask',      l:D+'/flask/flask-original.svg',             v:75, g:'Frameworks', c:'#B0BEC5' },
  { n:'Pandas',     l:D+'/pandas/pandas-original.svg',           v:88, g:'Data & AI',  c:'#B39DDB' },
  { n:'NumPy',      l:D+'/numpy/numpy-original.svg',             v:82, g:'Data & AI',  c:'#64B5F6' },
  { n:'Matplotlib', l:D+'/matplotlib/matplotlib-original.svg',   v:80, g:'Data & AI',  c:'#4DD0E1' },
  { n:'Scikit',     l:D+'/scikitlearn/scikitlearn-original.svg', v:72, g:'Data & AI',  c:'#FFB74D' },
  { n:'Streamlit',  l:'https://streamlit.io/images/brand/streamlit-mark-color.svg', v:80, g:'Data & AI', c:'#FF5252' },
  { n:'Oracle DB',  l:D+'/oracle/oracle-original.svg',           v:82, g:'Database',   c:'#EF5350' },
  { n:'MySQL',      l:D+'/mysql/mysql-original.svg',             v:78, g:'Database',   c:'#29B6F6' },
  { n:'SQLite',     l:D+'/sqlite/sqlite-original.svg',           v:75, g:'Database',   c:'#7986CB' },
  { n:'Git',        l:D+'/git/git-original.svg',                 v:85, g:'Tools',      c:'#FF7043' },
  { n:'GitHub',     l:D+'/github/github-original.svg',           v:85, g:'Tools',      c:'#E0E0E0' },
  { n:'VS Code',    l:D+'/vscode/vscode-original.svg',           v:92, g:'Tools',      c:'#29B6F6' },
  { n:'Docker',     l:D+'/docker/docker-original.svg',           v:60, g:'Tools',      c:'#26C6DA' },
]

// 6-5-6-5 honeycomb rows
const ROWS = [
  ALL_SKILLS.slice(0,  6),
  ALL_SKILLS.slice(6,  11),
  ALL_SKILLS.slice(11, 17),
  ALL_SKILLS.slice(17, 22),
]

const GROUPS = ['Languages','Frameworks','Data & AI','Database','Tools']
const GCOL: Record<string,string> = {
  'Languages':'#4FC3F7','Frameworks':'#00E676','Data & AI':'#CE93D8','Database':'#EF5350','Tools':'#FF7043'
}

const SOCIALS = [
  { icon:'🐙', label:'GitHub',     url:'https://github.com/jyotsnak1603',                          c:'#E0E0E0' },
  { icon:'💼', label:'LinkedIn',   url:'https://www.linkedin.com/in/jyotsna-chaudhary-0a165828a/', c:'#29B6F6' },
  { icon:'⚡', label:'HackerRank', url:'https://www.hackerrank.com/profile/jyotsnak1603',           c:'#00E676' },
  { icon:'👨‍🍳',label:'CodeChef',  url:'https://www.codechef.com/users/jyotsnak16',                c:'#FFB74D' },
]

const HEX = 'polygon(25% 0%,75% 0%,100% 50%,75% 100%,25% 100%,0% 50%)'
const W = 108, H = 96, GAP = 6

export default function Skills() {
  const { colors } = useTheme()
  const [hov, setHov] = useState<string|null>(null)
  const [filter, setFilter] = useState<string|null>(null)
  const [vis, setVis] = useState(false)

  useEffect(() => { setTimeout(() => setVis(true), 80) }, [])

  let idx = 0

  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'52px 20px 100px', background:'transparent' }}>
      <div style={{ width:'100%', maxWidth:'1000px' }}>

        {/* Header */}
        <div style={{ textAlign:'center', marginBottom:'24px' }}>
          <div className="level-badge">LEVEL 01 — TECH ARSENAL</div>
          <h2 className="section-title neon-cyan">MY STACK</h2>
          <p style={{ fontFamily:'Rajdhani,sans-serif', fontSize:'0.95rem', letterSpacing:'2px', color:colors.textMuted, marginTop:'4px' }}>
            HOVER ANY SKILL · DOT COLOR = CATEGORY
          </p>
        </div>

        {/* Category filter */}
        <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', justifyContent:'center', marginBottom:'28px' }}>
          {GROUPS.map(g => (
            <button key={g} onClick={() => setFilter(filter===g ? null : g)} style={{
              display:'flex', alignItems:'center', gap:'6px',
              fontFamily:'Orbitron,monospace', fontSize:'0.58rem', letterSpacing:'1px',
              padding:'5px 14px', borderRadius:'20px', cursor:'none', transition:'all 0.2s',
              border:`1px solid ${filter===g ? GCOL[g] : GCOL[g]+'50'}`,
              background: filter===g ? GCOL[g]+'20' : 'transparent',
              color: filter===g ? GCOL[g] : colors.textMuted,
              boxShadow: filter===g ? `0 0 12px ${GCOL[g]}40` : 'none',
            }}>
              <span style={{ width:7,height:7,borderRadius:'50%',background:GCOL[g],display:'inline-block',flexShrink:0,boxShadow:filter===g?`0 0 6px ${GCOL[g]}`:'none' }}/>
              {g.toUpperCase()}
            </button>
          ))}
          {filter && (
            <button onClick={()=>setFilter(null)} style={{
              fontFamily:'Orbitron,monospace',fontSize:'0.55rem',padding:'5px 12px',
              borderRadius:'20px',cursor:'none',border:'1px solid rgba(255,255,255,0.15)',
              background:'transparent',color:'rgba(255,255,255,0.4)',transition:'all 0.2s',
            }}>✕</button>
          )}
        </div>

        {/* Honeycomb */}
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:GAP }}>
          {ROWS.map((row, ri) => {
            const offset = ri % 2 === 1
            return (
              <div key={ri} style={{ display:'flex', gap:GAP, marginLeft: offset ? (W+GAP)*0.5 : 0 }}>
                {row.map(s => {
                  const i = idx++
                  const isHov = hov === s.n
                  const dimmed = filter !== null && filter !== s.g
                  return (
                    <div key={s.n}
                      onMouseEnter={()=>setHov(s.n)}
                      onMouseLeave={()=>setHov(null)}
                      style={{
                        position:'relative', width:W, height:H, cursor:'none', flexShrink:0,
                        opacity: vis ? (dimmed ? 0.18 : 1) : 0,
                        transform: vis ? (isHov ? 'scale(1.14)' : 'scale(1)') : 'scale(0.75)',
                        transition: vis
                          ? `opacity 0.3s, transform 0.2s ease`
                          : `opacity 0.4s ease ${i*30}ms, transform 0.4s ease ${i*30}ms`,
                        filter: isHov ? `drop-shadow(0 0 12px ${s.c}80)` : 'none',
                        zIndex: isHov ? 10 : 1,
                      }}
                    >
                      {/* Hex outer glow ring */}
                      <div style={{
                        position:'absolute', inset:-3,
                        clipPath: HEX,
                        background: isHov ? `${s.c}35` : 'transparent',
                        transition:'background 0.2s',
                      }}/>

                      {/* Hex body */}
                      <div style={{
                        position:'absolute', inset:0,
                        clipPath: HEX,
                        background: isHov
                          ? `linear-gradient(150deg, ${s.c}22 0%, ${s.c}0a 100%)`
                          : 'rgba(255,255,255,0.06)',
                        transition:'background 0.2s',
                      }}/>

                      {/* Hex border */}
                      <div style={{
                        position:'absolute', inset:1,
                        clipPath: HEX,
                        background:'transparent',
                        outline: `1.5px solid ${isHov ? s.c : s.c+'55'}`,
                        transition:'outline 0.2s',
                      }}/>

                      {/* Inner content */}
                      <div style={{
                        position:'absolute', inset:0,
                        display:'flex', flexDirection:'column',
                        alignItems:'center', justifyContent:'center', gap:4,
                      }}>
                        {/* Logo */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={s.l} alt={s.n} style={{
                          width:34, height:34, objectFit:'contain',
                          filter: isHov ? `brightness(1.2) drop-shadow(0 0 5px ${s.c}cc)` : 'brightness(0.9)',
                          transition:'filter 0.2s',
                        }}
                        onError={e=>{
                          e.currentTarget.style.display='none'
                          const p=e.currentTarget.parentElement
                          if(p&&!p.querySelector('.fb')){
                            const d=document.createElement('div')
                            d.className='fb'
                            d.style.cssText=`font-family:Orbitron,monospace;font-size:0.9rem;font-weight:900;color:${s.c};`
                            d.textContent=s.n.slice(0,2).toUpperCase()
                            p.appendChild(d)
                          }
                        }}/>

                        {/* Name */}
                        <div style={{
                          fontFamily:'Orbitron,monospace', fontSize:'0.44rem',
                          fontWeight:700, letterSpacing:'0.3px', textAlign:'center',
                          color: isHov ? s.c : 'rgba(255,255,255,0.85)',
                          lineHeight:1.25, maxWidth:W-20,
                          transition:'color 0.2s',
                        }}>{s.n}</div>

                        {/* LVL on hover */}
                        {isHov && (
                          <div style={{
                            fontFamily:'Orbitron,monospace', fontSize:'0.38rem',
                            color:s.c, letterSpacing:'1px',
                            animation:'fadeInScale 0.15s ease-out',
                          }}>LVL {s.v}</div>
                        )}
                      </div>

                      {/* Category dot */}
                      <div style={{
                        position:'absolute', top:10, right:'30%',
                        width:6, height:6, borderRadius:'50%',
                        background:s.c, opacity: isHov ? 1 : 0.6,
                        boxShadow: isHov ? `0 0 8px ${s.c}` : 'none',
                        transition:'all 0.2s',
                      }}/>
                    </div>
                  )
                })}
              </div>
            )
          })}
        </div>

        {/* Social links */}
        <div style={{ display:'flex', alignItems:'center', gap:'12px', margin:'32px 0 16px' }}>
          <div style={{ flex:1, height:'1px', background:'linear-gradient(90deg,rgba(0,245,255,0.2),transparent)' }}/>
          <div style={{ fontFamily:'Orbitron,monospace', fontSize:'0.58rem', letterSpacing:'4px', color:'rgba(0,245,255,0.5)' }}>◈ FIND ME ON ◈</div>
          <div style={{ flex:1, height:'1px', background:'linear-gradient(270deg,rgba(0,245,255,0.2),transparent)' }}/>
        </div>
        <div style={{ display:'flex', gap:'10px', flexWrap:'wrap', justifyContent:'center' }}>
          {SOCIALS.map((s,i) => (
            <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" 
              aria-label={`Visit my ${s.label}`}
              style={{
              display:'flex', alignItems:'center', gap:'8px', padding:'9px 20px',
              background:`${s.c}12`, border:`1px solid ${s.c}45`,
              color:s.c, fontFamily:'Orbitron,monospace', fontSize:'0.6rem',
              letterSpacing:'1px', textDecoration:'none', cursor:'none',
              borderRadius:'6px', transition:'all 0.2s',
            }}
            onMouseEnter={e=>(e.currentTarget.style.boxShadow=`0 0 14px ${s.c}55`)}
            onMouseLeave={e=>(e.currentTarget.style.boxShadow='none')}
            >
              <span style={{fontSize:'1rem'}}>{s.icon}</span>{s.label.toUpperCase()}
            </a>
          ))}
        </div>

      </div>
    </div>
  )
}