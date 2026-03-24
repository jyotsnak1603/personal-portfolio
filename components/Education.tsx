'use client'
import { useState, useEffect } from 'react'
import { useTheme } from './ThemeContext'

const education = [
  {
    institute:'Bhartiya Public School',
    short:'BPS',
    degree:'10th — CBSE',
    duration:'2018 – 2020',
    location:'Sikar, Rajasthan',
    score:'96%',
    scoreLabel:'PERCENTAGE',
    icon:'🏫',
    color:'255,190,11',
    desc:'Built the foundation. Topped the school with 96% — curiosity started here.',
    subjects:['Mathematics','Science','English','Hindi','Social Studies'],
  },
  {
    institute:'Matrix Sr Sec School',
    short:'MATRIX',
    degree:'12th — Science Stream',
    duration:'2020 – 2022',
    location:'Sikar, Rajasthan',
    score:'84.33%',
    scoreLabel:'PERCENTAGE',
    icon:'📚',
    color:'131,56,236',
    desc:'Science stream, competitive pressure, JEE prep. First exposure to structured problem-solving at scale.',
    subjects:['Physics','Chemistry','Mathematics','English','Computer Science'],
  },
  {
    institute:'Lovely Professional University',
    short:'LPU',
    degree:'B.Tech — Computer Science & Engineering',
    duration:'2023 – Present',
    location:'Jalandhar / Phagwara, Punjab',
    score:'7.65',
    scoreLabel:'CGPA',
    icon:'🎓',
    color:'0,245,255',
    current:true,
    desc:'Where code became career. 3 years of projects, hackathons, bootcamps, and building things that matter.',
    subjects:['Data Structures','DBMS','OS','Computer Networks','AI/ML','Web Development'],
  },
]

export default function Education() {
  const { colors } = useTheme()
  const [visible, setVisible] = useState(false)
  const [activeEdu, setActiveEdu] = useState(2) // LPU selected by default

  useEffect(() => { setTimeout(() => setVisible(true), 150) }, [])

  const edu = education[activeEdu]

  return (
    <div style={{
      minHeight:'100vh',display:'flex',flexDirection:'column',
      alignItems:'center',justifyContent:'center',
      padding:'80px 20px 100px',background:'transparent',
    }}>
      <div style={{width:'100%',maxWidth:'1000px',zIndex:10}}>

        {/* Header */}
        <div style={{textAlign:'center',marginBottom:'48px'}}>
          <div className="level-badge">LEVEL 05 — ORIGIN STORY</div>
          <h2 className="section-title" style={{color:'#8338ec',textShadow:'0 0 20px #8338ec'}}>
            EDUCATION PATH
          </h2>
          <p style={{fontFamily:'Rajdhani,sans-serif',fontSize:'0.9rem',letterSpacing:'2px',color:colors.textMuted}}>
            THE JOURNEY THAT FORGED THE BUILDER
          </p>
        </div>

        {/* ─── HORIZONTAL TIMELINE ─── */}
        <div style={{position:'relative',marginBottom:'48px'}}>

          {/* Timeline spine */}
          <div style={{
            position:'absolute',top:'36px',left:'10%',right:'10%',height:'2px',
            background:`linear-gradient(90deg,rgb(255,190,11),rgb(131,56,236),rgb(0,245,255))`,
            opacity:0.35,
          }}/>

          {/* Nodes */}
          <div style={{display:'flex',justifyContent:'space-around',position:'relative'}}>
            {education.map((e,i)=>(
              <div
                key={e.institute}
                onClick={()=>setActiveEdu(i)}
                role="button"
                aria-label={`View education details for ${e.institute}`}
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setActiveEdu(i) }}
                style={{
                  display:'flex',flexDirection:'column',alignItems:'center',
                  gap:'12px',cursor:'none',
                  transform:visible?'translateY(0)':'translateY(20px)',
                  opacity:visible?1:0,
                  transition:`all 0.5s ease ${i*0.15}s`,
                  flex:'0 0 30%',
                }}
              >
                {/* Node circle */}
                <div style={{
                  width:'72px',height:'72px',borderRadius:'50%',
                  background:activeEdu===i?`rgba(${e.color},0.2)`:'rgba(255,255,255,0.04)',
                  border:`2px solid rgba(${e.color},${activeEdu===i?'0.9':'0.35'})`,
                  boxShadow:activeEdu===i?`0 0 20px rgba(${e.color},0.5),0 0 40px rgba(${e.color},0.2)`:'none',
                  display:'flex',alignItems:'center',justifyContent:'center',
                  fontSize:'1.8rem',transition:'all 0.3s',
                  transform:activeEdu===i?'scale(1.12)':'scale(1)',
                  zIndex:2,position:'relative',
                }}>
                  {e.icon}
                  {e.current && (
                    <div style={{
                      position:'absolute',top:'-4px',right:'-4px',
                      width:'14px',height:'14px',borderRadius:'50%',
                      background:'#00f5ff',
                      boxShadow:'0 0 8px #00f5ff',
                      animation:'neonFlicker 2s infinite',
                    }}/>
                  )}
                </div>

                {/* Label */}
                <div style={{textAlign:'center'}}>
                  <div style={{
                    fontFamily:'Orbitron,monospace',fontSize:'1.1rem',fontWeight:700,
                    letterSpacing:'1px',
                    color:activeEdu===i?`rgb(${e.color})`:colors.textMuted,
                    transition:'color 0.3s',marginBottom:'3px',
                  }}>
                    {e.short}
                  </div>
                  <div style={{
                    fontFamily:'Orbitron,monospace',fontSize:'0.5rem',
                    letterSpacing:'1px',color:`rgba(${e.color},0.6)`,
                  }}>
                    {e.duration}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── ACTIVE EDUCATION CARD ─── */}
        <div
          key={activeEdu}
          style={{
            display:'grid',gridTemplateColumns:'1fr 2fr',gap:'0',
            background:`rgba(${edu.color},0.04)`,
            backdropFilter:'blur(20px)',WebkitBackdropFilter:'blur(20px)',
            border:`1px solid rgba(${edu.color},0.3)`,
            overflow:'hidden',
            boxShadow:`0 0 40px rgba(${edu.color},0.1),inset 0 0 60px rgba(${edu.color},0.03)`,
            animation:'fadeInScale 0.4s ease-out',
            clipPath:'polygon(14px 0%,100% 0%,calc(100% - 14px) 100%,0% 100%)',
          }}
        >
          {/* Left — Score & meta */}
          <div style={{
            padding:'36px 28px',
            background:`rgba(${edu.color},0.06)`,
            borderRight:`1px solid rgba(${edu.color},0.15)`,
            display:'flex',flexDirection:'column',alignItems:'center',
            justifyContent:'center',gap:'20px',textAlign:'center',
          }}>
            {/* Big score */}
            <div>
              <div style={{
                fontFamily:'Orbitron,monospace',fontSize:'0.5rem',
                letterSpacing:'3px',color:`rgba(${edu.color},0.6)`,marginBottom:'8px',
              }}>
                {edu.scoreLabel}
              </div>
              <div style={{
                fontFamily:'Orbitron,monospace',
                fontSize:'clamp(2.5rem,5vw,3.5rem)',
                fontWeight:900,
                color:`rgb(${edu.color})`,
                textShadow:`0 0 20px rgba(${edu.color},0.6)`,
                lineHeight:1,
              }}>
                {edu.score}
              </div>
            </div>

            {/* Icon large */}
            <div style={{fontSize:'3rem',filter:`drop-shadow(0 0 12px rgba(${edu.color},0.6))`}}>
              {edu.icon}
            </div>

            {/* Duration pill */}
            <div style={{
              padding:'6px 16px',
              background:`rgba(${edu.color},0.12)`,
              border:`1px solid rgba(${edu.color},0.3)`,
              fontFamily:'Orbitron,monospace',fontSize:'1.1rem',letterSpacing:'2px',
              color:`rgb(${edu.color})`,
              clipPath:'polygon(5px 0%,100% 0%,calc(100% - 5px) 100%,0% 100%)',
            }}>
              {edu.duration}
            </div>

            {edu.current && (
              <div style={{
                fontFamily:'Orbitron,monospace',fontSize:'1rem',letterSpacing:'3px',
                color:'#00f5ff',padding:'4px 12px',
                border:'1px solid rgba(0,245,255,0.4)',
                background:'rgba(0,245,255,0.08)',
                animation:'neonFlicker 2.5s infinite',
              }}>
                ● ACTIVE
              </div>
            )}
          </div>

          {/* Right — Details */}
          <div style={{padding:'32px 32px 28px'}}>
            <div style={{
              fontFamily:'Orbitron,monospace',fontSize:'1.1rem',letterSpacing:'3px',
              color:`rgba(${edu.color},0.7)`,marginBottom:'8px',
            }}>
              {edu.icon} {edu.degree}
            </div>
            <h3 style={{
              fontFamily:'Orbitron,monospace',
              fontSize:'clamp(1rem,2.5vw,1.4rem)',
              fontWeight:700,color:colors.text,
              letterSpacing:'1px',lineHeight:1.3,
              marginBottom:'6px',
            }}>
              {edu.institute}
            </h3>
            <div style={{
              fontFamily:'Rajdhani,sans-serif',fontSize:'1.1rem',
              color:colors.textMuted,letterSpacing:'1px',marginBottom:'18px',
            }}>
              📍 {edu.location}
            </div>

            {/* Description */}
            <p style={{
              fontFamily:'Rajdhani,sans-serif',fontSize:'1rem',
              color:colors.textMuted,lineHeight:1.7,marginBottom:'20px',
              borderLeft:`2px solid rgba(${edu.color},0.35)`,
              paddingLeft:'14px',
            }}>
              {edu.desc}
            </p>

            {/* Subjects */}
            <div>
              <div style={{
                fontFamily:'Orbitron,monospace',fontSize:'0.5rem',
                letterSpacing:'3px',color:`rgba(${edu.color},0.6)`,marginBottom:'10px',
              }}>
                KEY SUBJECTS
              </div>
              <div style={{display:'flex',flexWrap:'wrap',gap:'7px'}}>
                {edu.subjects.map(s=>(
                  <span key={s} style={{
                    fontFamily:'Rajdhani,sans-serif',fontSize:'0.8rem',
                    letterSpacing:'1px',padding:'4px 12px',
                    border:`1px solid rgba(${edu.color},0.25)`,
                    color:`rgba(${edu.color},0.75)`,
                    background:`rgba(${edu.color},0.06)`,
                    clipPath:'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)',
                  }}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}