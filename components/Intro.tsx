'use client'
import { useState, useEffect, useRef } from 'react'
import { useTheme } from './ThemeContext'

interface IntroProps { onStart: () => void }

const ROLES = ['AI Agent Developer','Full Stack Developer','AI Workflows Builder','Data Analyst','Python Engineer','Problem Solver']
const SOCIALS = [
  { icon:'🐙', label:'GitHub',     url:'https://github.com/jyotsnak1603',          c:'200,200,200' },
  { icon:'💼', label:'LinkedIn',   url:'https://www.linkedin.com/in/jyotsna-chaudhary-0a165828a/', c:'0,150,255'   },
  { icon:'🔥', label:'LeetCode',   url:'https://leetcode.com/u/jyotsna16/',                        c:'255,161,22'  },
  { icon:'⚡', label:'HackerRank', url:'https://www.hackerrank.com/profile/jyotsnak1603',             c:'0,220,100'   },
  { icon:'👨‍🍳',label:'CodeChef',  url:'https://www.codechef.com/users/jyotsnak16',               c:'255,160,60'  },
]

export default function Intro({ onStart }: IntroProps) {
  const { colors } = useTheme()
  const [phase, setPhase]     = useState<'start'|'hero'>('start')
  const [roleIdx, setRoleIdx] = useState(0)
  const [carX, setCarX]       = useState(-320)
  const [lit, setLit]         = useState(false)
  const [vis, setVis]         = useState({ photo:false, right:false, btns:false })
  const driveRef = useRef<ReturnType<typeof setInterval>|null>(null)

  useEffect(() => {
    if (phase !== 'hero') return
    const t = setInterval(() => setRoleIdx(p => (p+1) % ROLES.length), 2200)
    return () => clearInterval(t)
  }, [phase])

  useEffect(() => {
    if (phase !== 'hero') return
    let x = -320
    driveRef.current = setInterval(() => {
      x += 9; setCarX(x)
      if (x > -60) setLit(true)
      if (x > (typeof window !== 'undefined' ? window.innerWidth : 1600) + 100)
        clearInterval(driveRef.current!)
    }, 16)
    setTimeout(() => setVis(v=>({...v,photo:true})), 100)
    setTimeout(() => setVis(v=>({...v,right:true})), 500)
    setTimeout(() => setVis(v=>({...v,btns:true})),  1200)
    return () => clearInterval(driveRef.current!)
  }, [phase])

  const blds = [
    {w:50,h:140,l:'0%',c:'0,245,255'},{w:70,h:220,l:'4%',c:'131,56,236'},
    {w:40,h:105,l:'9%',c:'0,245,255'},{w:90,h:275,l:'13%',c:'255,0,110'},
    {w:55,h:175,l:'21%',c:'131,56,236'},{w:34,h:98,l:'27%',c:'0,245,255'},
    {w:80,h:250,l:'31%',c:'255,190,11'},
    {w:48,h:145,l:'52%',c:'0,245,255'},{w:100,h:310,l:'57%',c:'131,56,236'},
    {w:62,h:195,l:'65%',c:'255,0,110'},{w:38,h:115,l:'72%',c:'0,245,255'},
    {w:88,h:262,l:'77%',c:'255,190,11'},{w:52,h:155,l:'85%',c:'131,56,236'},
    {w:68,h:222,l:'90%',c:'0,245,255'},{w:44,h:128,l:'96%',c:'255,0,110'},
  ]

  return (
    <div style={{position:'relative',width:'100%',height:'100vh',overflow:'hidden',background:colors.bg}}>

      {/* grid floor */}
      <div style={{position:'absolute',bottom:0,left:0,right:0,height:'28%',zIndex:1,
        backgroundImage:`linear-gradient(rgba(0,245,255,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(0,245,255,0.05) 1px,transparent 1px)`,
        backgroundSize:'55px 55px',animation:'gridMove 2s linear infinite',
        transform:'perspective(500px) rotateX(58deg)',transformOrigin:'bottom'}}/>

      {/* buildings */}
      <div style={{position:'absolute',bottom:'10%',left:0,right:0,height:'58%',zIndex:2,pointerEvents:'none'}}>
        {blds.map((b,i)=>(
          <div key={i} style={{position:'absolute',left:b.l,bottom:0,width:b.w,height:b.h,
            background:`linear-gradient(to top,rgba(${b.c},0.09),rgba(2,8,24,0.94))`,
            borderTop:`2px solid rgba(${b.c},0.26)`}}>
            {[...Array(Math.floor(b.h/26))].map((_,wi)=>(
              <div key={wi} style={{position:'absolute',top:wi*26+4,left:'14%',width:'72%',height:5,
                background:(wi*i)%3===0?`rgba(${b.c},0.2)`:'transparent'}}/>
            ))}
          </div>
        ))}
      </div>

      {/* horizon + road */}
      <div style={{position:'absolute',bottom:'10%',left:0,right:0,height:'2px',zIndex:3,
        background:'linear-gradient(90deg,transparent,rgba(0,245,255,0.35),rgba(131,56,236,0.25),rgba(255,0,110,0.22),transparent)',
        boxShadow:'0 0 16px rgba(0,245,255,0.22)'}}/>
      <div style={{position:'absolute',bottom:0,left:0,right:0,height:'10%',zIndex:3,
        background:'linear-gradient(to top,rgba(0,0,0,0.92),rgba(4,16,48,0.62))',
        borderTop:'1px solid rgba(0,245,255,0.12)'}}>
        <div style={{position:'absolute',top:'50%',left:0,right:0,height:'2px',
          background:'repeating-linear-gradient(90deg,rgba(255,190,11,0.26) 0px,rgba(255,190,11,0.26) 36px,transparent 36px,transparent 72px)'}}/>
      </div>

      {/* clouds */}
      {[0,1,2,3].map(i=>(
        <div key={i} style={{position:'absolute',top:`${4+i*12}%`,zIndex:2,
          width:`${70+i*55}px`,height:`${15+i*5}px`,borderRadius:'50px',
          background:`rgba(${i%2===0?'0,245,255':'131,56,236'},0.035)`,
          border:`1px solid rgba(${i%2===0?'0,245,255':'131,56,236'},0.08)`,
          animation:`floatCloud ${18+i*6}s linear infinite`,animationDelay:`${-i*4}s`,filter:'blur(1px)'}}/>
      ))}

      {/* ═══ PRESS START ═══ */}
      {phase === 'start' && (
        <div style={{position:'absolute',inset:0,zIndex:20,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
          <div style={{fontFamily:'Orbitron,monospace',fontSize:'0.55rem',letterSpacing:'8px',color:`${colors.accent1}42`,marginBottom:'24px'}}>
            ◈ PORTFOLIO OS v2026 ◈
          </div>
          <h1 style={{fontFamily:'Orbitron,monospace',fontSize:'clamp(3rem,10vw,7rem)',fontWeight:900,letterSpacing:'5px',lineHeight:0.9,color:colors.accent1,textShadow:`0 0 40px ${colors.accent1}`,display:'block',textAlign:'center'}}>JYOTSNA</h1>
          <h1 style={{fontFamily:'Orbitron,monospace',fontSize:'clamp(3rem,10vw,7rem)',fontWeight:900,letterSpacing:'5px',lineHeight:0.9,color:colors.accent2,textShadow:`0 0 40px ${colors.accent2}`,display:'block',textAlign:'center',marginBottom:'40px'}}>CHAUDHARY</h1>
          <div style={{width:'280px',height:'1px',background:`linear-gradient(90deg,transparent,${colors.accent1},${colors.accent2},transparent)`,marginBottom:'38px'}}/>
          <button onClick={()=>setPhase('hero')} className="game-btn" style={{fontSize:'1rem',letterSpacing:'4px',padding:'14px 44px',animation:'neonFlicker 3s infinite'}}>
            ▶ PRESS START
          </button>
          
          <button 
            onClick={onStart}
            style={{
              marginTop: '40px',
              fontFamily: 'Orbitron, monospace',
              fontSize: '0.65rem',
              letterSpacing: '3px',
              color: 'rgba(255,255,255,0.25)',
              background: 'transparent',
              border: 'none',
              cursor: 'none',
              transition: 'color 0.3s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = colors.accent1}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.25)'}
          >
            SKIP INTRO ⏭
          </button>

          <div style={{marginTop:'22px',fontFamily:'Rajdhani,sans-serif',fontSize:'0.68rem',letterSpacing:'4px',color:colors.textMuted}}>INSERT COIN TO EXPLORE</div>
        </div>
      )}

      {/* ═══ HERO ═══ */}
      {phase === 'hero' && (
        <div style={{
          position:'absolute',inset:0,zIndex:20,
          display:'flex',alignItems:'center',justifyContent:'center',
          paddingBottom:'10%',
        }}>
          {/* max-width wrapper */}
          <div style={{
            width:'100%',maxWidth:'1100px',padding:'0 6vw',
            display:'flex',alignItems:'center',
            gap:'clamp(36px,5vw,80px)',
          }}>

            {/* ══ PHOTO (no stats underneath) ══ */}
            <div style={{
              flexShrink:0,
              opacity:vis.photo?1:0,
              transform:vis.photo?'translateX(0) scale(1)':'translateX(-40px) scale(0.96)',
              transition:'opacity 0.75s ease, transform 0.75s cubic-bezier(0.22,1,0.36,1)',
            }}>
              <div style={{position:'relative',width:'clamp(220px,21vw,280px)',height:'clamp(275px,27vw,350px)'}}>

                {/* ambient glow */}
                <div style={{position:'absolute',inset:'-22px',borderRadius:'26px',
                  background:`radial-gradient(ellipse,rgba(0,245,255,0.13) 0%,transparent 65%)`,
                  filter:'blur(18px)',zIndex:0}}/>

                {/* two spinning rings */}
                <div style={{position:'absolute',inset:'-13px',borderRadius:'22px',zIndex:1,
                  border:'1px solid rgba(0,245,255,0.11)',animation:'portal-spin 24s linear infinite'}}/>
                <div style={{position:'absolute',inset:'-6px',borderRadius:'17px',zIndex:1,
                  border:'1px dashed rgba(131,56,236,0.16)',animation:'portal-spin 16s linear infinite reverse'}}/>

                {/* corner brackets */}
                <div style={{position:'absolute',top:'-5px',left:'-5px',width:'22px',height:'22px',zIndex:6,borderTop:`2px solid ${colors.accent1}`,borderLeft:`2px solid ${colors.accent1}`}}/>
                <div style={{position:'absolute',top:'-5px',right:'-5px',width:'22px',height:'22px',zIndex:6,borderTop:`2px solid ${colors.accent1}`,borderRight:`2px solid ${colors.accent1}`}}/>
                <div style={{position:'absolute',bottom:'-5px',left:'-5px',width:'22px',height:'22px',zIndex:6,borderBottom:`2px solid ${colors.accent2}`,borderLeft:`2px solid ${colors.accent2}`}}/>
                <div style={{position:'absolute',bottom:'-5px',right:'-5px',width:'22px',height:'22px',zIndex:6,borderBottom:`2px solid ${colors.accent2}`,borderRight:`2px solid ${colors.accent2}`}}/>

                {/* scanline texture */}
                <div style={{position:'absolute',inset:0,borderRadius:'13px',zIndex:4,pointerEvents:'none',
                  background:'repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,245,255,0.009) 3px,rgba(0,245,255,0.009) 4px)'}}/>

                {/* photo box */}
                <div style={{width:'100%',height:'100%',borderRadius:'13px',position:'relative',overflow:'hidden',zIndex:2,
                  border:`2px solid ${colors.accent1}`,
                  boxShadow:`0 0 20px rgba(0,245,255,0.22),0 0 48px rgba(0,245,255,0.07),inset 0 0 16px rgba(0,245,255,0.04)`}}>
                  {/* real photo */}
                  <img src="/photo.jpg" alt="Jyotsna Chaudhary"
                    style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',objectPosition:'top center',zIndex:2}}/>
                  {/* SVG placeholder */}
                  <svg style={{position:'absolute',inset:0,zIndex:1}} width="100%" height="100%" viewBox="0 0 200 260">
                    <rect width="200" height="260" fill="#041030"/>
                    <circle cx="100" cy="90" r="44" fill="rgba(0,245,255,0.1)" stroke="#00f5ff" strokeWidth="1.3"/>
                    <path d="M14 212 Q14 160 100 160 Q186 160 186 212" fill="rgba(0,245,255,0.06)" stroke="#00f5ff" strokeWidth="1.2"/>
                    <text x="100" y="98" textAnchor="middle" fill="#00f5ff" fontSize="24" fontFamily="Orbitron,monospace" fontWeight="700">JC</text>
                    <text x="100" y="124" textAnchor="middle" fill="rgba(0,245,255,0.28)" fontSize="6.5" fontFamily="Orbitron,monospace" letterSpacing="1.5">YOUR PHOTO HERE</text>
                  </svg>
                  {/* shimmer */}
                  <div style={{position:'absolute',inset:0,zIndex:3,pointerEvents:'none',borderRadius:'12px',
                    background:'linear-gradient(135deg,rgba(0,245,255,0.055) 0%,transparent 48%)'}}/>
                  {/* HUD strip */}
                  <div style={{position:'absolute',bottom:0,left:0,right:0,zIndex:4,padding:'5px 10px',
                    background:'linear-gradient(to top,rgba(2,8,24,0.88),transparent)',
                    display:'flex',justifyContent:'space-between',alignItems:'center',
                    fontFamily:'Orbitron,monospace',fontSize:'0.33rem',letterSpacing:'2px'}}>
                    <span style={{color:'rgba(0,245,255,0.48)'}}>ID: JC-2026</span>
                    <div style={{display:'flex',alignItems:'center',gap:'4px'}}>
                      <div style={{width:'5px',height:'5px',borderRadius:'50%',background:'#06ffa5',
                        boxShadow:'0 0 5px #06ffa5',animation:'neonFlicker 1.8s infinite'}}/>
                      <span style={{color:'#06ffa5'}}>ONLINE</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ══ RIGHT: text ══ */}
            <div style={{
              flex:1,minWidth:0,
              display:'flex',flexDirection:'column',
              gap:'clamp(9px,1.3vh,15px)',
              opacity:vis.right?1:0,
              transform:vis.right?'translateX(0)':'translateX(44px)',
              transition:'opacity 0.75s ease, transform 0.75s cubic-bezier(0.22,1,0.36,1)',
            }}>

              <div style={{fontFamily:'Orbitron,monospace',fontSize:'0.42rem',letterSpacing:'6px',color:`${colors.accent1}44`}}>
                ◈ AI AGENT DEVELOPER · FULL STACK · DATA · 2026
              </div>

              {/* name */}
              <div style={{lineHeight:0.9}}>
                <div style={{fontFamily:'Orbitron,monospace',fontSize:'clamp(2.4rem,5.8vw,4.6rem)',fontWeight:900,letterSpacing:'2px',
                  color:colors.accent1,textShadow:`0 0 30px ${colors.accent1},0 0 60px rgba(0,245,255,0.14)`}}>JYOTSNA</div>
                <div style={{fontFamily:'Orbitron,monospace',fontSize:'clamp(2.4rem,5.8vw,4.6rem)',fontWeight:900,letterSpacing:'2px',
                  color:colors.accent2,textShadow:`0 0 30px ${colors.accent2}`}}>CHAUDHARY</div>
              </div>

              {/* role badge */}
              <div style={{display:'inline-flex',alignItems:'center',gap:'9px',maxWidth:'fit-content',
                padding:'7px 16px',background:'rgba(255,190,11,0.07)',border:'1px solid rgba(255,190,11,0.26)',
                clipPath:'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)'}}>
                <div style={{width:'6px',height:'6px',borderRadius:'50%',flexShrink:0,
                  background:colors.accent3,boxShadow:`0 0 7px ${colors.accent3}`,animation:'neonFlicker 1.5s infinite'}}/>
                <span style={{fontFamily:'Rajdhani,sans-serif',fontSize:'clamp(0.88rem,1.75vw,1.02rem)',
                  fontWeight:700,letterSpacing:'3px',color:colors.accent3,
                  minWidth:'clamp(160px,15vw,210px)'}}>{ROLES[roleIdx]}</span>
              </div>

              {/* info chips */}
              <div style={{display:'flex',flexWrap:'wrap',gap:'6px'}}>
                {[{i:'🎓',t:'LPU Punjab · B.Tech CSE'},{i:'📅',t:'2023 – Present'},{i:'📍',t:'Sikar, Rajasthan'}].map((c,idx)=>(
                  <div key={idx} style={{display:'inline-flex',alignItems:'center',gap:'5px',padding:'4px 11px',
                    background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.08)',
                    fontFamily:'Rajdhani,sans-serif',fontSize:'0.7rem',letterSpacing:'1px',color:colors.textMuted,
                    clipPath:'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)'}}>
                    <span style={{fontSize:'0.82rem'}}>{c.i}</span>{c.t}
                  </div>
                ))}
              </div>

              {/* divider */}
              <div style={{height:'1px',background:`linear-gradient(90deg,${colors.accent1}22,${colors.accent2}14,transparent)`}}/>

              {/* socials */}
              <div style={{display:'flex',gap:'7px',flexWrap:'wrap'}}>
                {SOCIALS.map((s,i)=>(
                  <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" 
                    aria-label={`Visit my ${s.label}`}
                    style={{
                    display:'flex',alignItems:'center',gap:'5px',padding:'6px 12px',
                    background:`rgba(${s.c},0.06)`,border:`1px solid rgba(${s.c},0.22)`,
                    color:`rgb(${s.c})`,fontFamily:'Orbitron,monospace',fontSize:'0.41rem',
                    letterSpacing:'1px',textDecoration:'none',cursor:'none',
                    clipPath:'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)',transition:'all 0.2s'}}>
                    <span style={{fontSize:'0.8rem'}}>{s.icon}</span>{s.label.toUpperCase()}
                  </a>
                ))}
              </div>

              {/* CTAs */}
              {vis.btns && (
                <div style={{display:'flex',gap:'12px',flexWrap:'wrap',paddingTop:'2px',animation:'fadeInScale 0.45s ease-out'}}>
                  <button onClick={onStart} className="game-btn" aria-label="Enter the portfolio" style={{fontSize:'0.77rem',letterSpacing:'2px',padding:'11px 26px'}}>
                    DIVE IN ►
                  </button>
                  <a href="/Jyotsna_Resume.pdf" download aria-label="Download my Resume PDF" style={{
                    fontFamily:'Orbitron,monospace',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',
                    padding:'11px 20px',border:`2px solid ${colors.accent3}`,background:'rgba(255,190,11,0.05)',
                    color:colors.accent3,textDecoration:'none',fontSize:'0.7rem',
                    clipPath:'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
                    display:'inline-flex',alignItems:'center',gap:'7px',cursor:'none',transition:'all 0.2s'}}>
                    ⬇ DOWNLOAD RESUME
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* car */}
      {phase === 'hero' && (
        <div style={{position:'absolute',bottom:'0.5%',zIndex:25,pointerEvents:'none',left:`${carX}px`,transition:'none'}}>
          {lit&&<div style={{position:'absolute',right:'-250px',top:'11px',width:'250px',height:'26px',
            background:'linear-gradient(90deg,rgba(255,190,11,0.2),transparent)',filter:'blur(5px)',
            clipPath:'polygon(0 38%,100% 0%,100% 100%,0 62%)'}}/>}
          <svg width="260" height="92" viewBox="0 0 260 92">
            <defs>
              <filter id="cgl3"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
              <linearGradient id="bg4" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#041030"/><stop offset="100%" stopColor="#062060"/>
              </linearGradient>
            </defs>
            <path d="M23 68 L23 44 Q30 26 58 20 L105 13 Q128 8 151 14 L195 30 Q228 40 234 54 L234 68 Z" fill="url(#bg4)" stroke="#00f5ff" strokeWidth="1.6" filter="url(#cgl3)"/>
            <path d="M64 21 L106 12 Q129 7 152 12 L192 28" fill="none" stroke="rgba(0,245,255,0.35)" strokeWidth="0.7"/>
            <path d="M68 22 L106 12 Q124 8 136 14 L164 29 L141 32 L112 35 L84 34 Z" fill="rgba(0,245,255,0.055)" stroke="rgba(0,245,255,0.2)" strokeWidth="0.7"/>
            <line x1="32" y1="68" x2="228" y2="68" stroke="#8338ec" strokeWidth="2.6" opacity="0.72" filter="url(#cgl3)"/>
            <line x1="38" y1="51" x2="230" y2="51" stroke="rgba(0,245,255,0.2)" strokeWidth="0.9"/>
            {[64,190].map((cx,i)=>(
              <g key={i}>
                <circle cx={cx} cy="73" r="17" fill="#020818" stroke="#00f5ff" strokeWidth="1.7" filter="url(#cgl3)"/>
                <circle cx={cx} cy="73" r="9" fill="rgba(0,245,255,0.08)" stroke="rgba(0,245,255,0.42)" strokeWidth="0.9"/>
                <circle cx={cx} cy="73" r="3.2" fill="#00f5ff" filter="url(#cgl3)"/>
                {[0,60,120,180,240,300].map((a,j)=>(
                  <line key={j} x1={cx+Math.cos(a*Math.PI/180)*3.2} y1={73+Math.sin(a*Math.PI/180)*3.2}
                    x2={cx+Math.cos(a*Math.PI/180)*8.5} y2={73+Math.sin(a*Math.PI/180)*8.5}
                    stroke="rgba(0,245,255,0.35)" strokeWidth="0.85"/>
                ))}
              </g>
            ))}
            <ellipse cx="233" cy="51" rx="6.5" ry="5" fill="#ffbe0b" filter="url(#cgl3)" opacity="0.95"/>
            <ellipse cx="233" cy="51" rx="12" ry="8.5" fill="rgba(255,190,11,0.17)" filter="url(#cgl3)"/>
            <rect x="23" y="47" width="5" height="10.5" rx="1.5" fill="#ff006e" filter="url(#cgl3)"/>
            <line x1="0" y1="42" x2="20" y2="42" stroke="rgba(0,245,255,0.36)" strokeWidth="1.1"/>
            <line x1="0" y1="51" x2="19" y2="51" stroke="rgba(0,245,255,0.22)" strokeWidth="0.85"/>
            <line x1="3" y1="60" x2="20" y2="60" stroke="rgba(0,245,255,0.13)" strokeWidth="0.65"/>
          </svg>
          <div style={{position:'absolute',bottom:'-3px',left:'16px',width:'200px',height:'6px',
            background:'radial-gradient(ellipse,rgba(0,245,255,0.17),transparent 70%)',filter:'blur(4px)'}}/>
        </div>
      )}

      {/* scanlines */}
      <div style={{position:'absolute',inset:0,zIndex:60,pointerEvents:'none',
        backgroundImage:'repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.046) 2px,rgba(0,0,0,0.046) 4px)'}}/>
    </div>
  )
}
