'use client'
import { useState } from 'react'
import { useTheme } from './ThemeContext'

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

const projects = [
  {
    name:'FinSight AI',emoji:'📈',date:'2026',color:'157,78,221',tag:'AI BASED · AGENT',priority:1,
    problem:'Need an autonomous agent to conduct deep financial research, fetch hard metrics, scrape real-time news, and deliver an institutional-grade verdict.',
    solution:'Next.js multi-agent LangGraph workflow. Sequential execution with Alpha Vantage and Tavily APIs. Rapidly prototyped fallback wrapper to Groq/Llama-3 for robust agentic workflows.',
    impact:'Fully autonomous agent providing INVEST/WATCHLIST/PASS verdicts with structured Devil\'s Advocate committee reviews.',
    tech:['Next.js','LangGraph','Gemini API','Alpha Vantage','Tavily'],
    techIcons:[`${DEVICON}/nextjs/nextjs-original.svg`,'https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg',`${DEVICON}/react/react-original.svg`],
    github:'https://github.com/jyotsnak1603',
    live:'https://fin-sight-beta-pied.vercel.app/',
    image:'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=700&h=400&fit=crop&auto=format&q=80',
  },
  {
    name:'XenoReach AI',emoji:'🎯',date:'Jun 2026',color:'255,214,10',tag:'FULL STACK · AI',priority:2,
    problem:'D2C brands struggle to turn customer data into effective campaigns, targeting, and messaging without getting overwhelmed.',
    solution:'AI-Native CRM using Django, Next.js, and PostgreSQL. Features human-in-the-loop AI workflows for audience segmentation and campaign messages.',
    impact:'Simulated realistic communication workflows with dedicated channel service and AI insights. Fully responsive dashboard.',
    tech:['Next.js','Django','PostgreSQL','Gemini API','Tailwind CSS'],
    techIcons:[`${DEVICON}/nextjs/nextjs-original.svg`,`${DEVICON}/django/django-plain.svg`,`${DEVICON}/postgresql/postgresql-original.svg`,'https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg',`${DEVICON}/tailwindcss/tailwindcss-original.svg`],
    github:'https://github.com/jyotsnak1603/xenoreach-ai',
    live:'https://xenoreach-ai-one.vercel.app/',
    image:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&h=400&fit=crop&auto=format&q=80',
  },
  {
    name:'StudyAI',emoji:'🤖',date:'Mar 2026',color:'0,245,255',tag:'AI BASED · AGENT',priority:3,
    problem:'Students lack a single AI-powered platform for adaptive quizzes, intelligent scheduling, and personalized tutoring.',
    solution:'Django backend with 3 autonomous Gemini AI agents — Quiz Generator, Schedule Advisor, Tutor — integrated into a scalable knowledge workflow and RAG-based pipeline.',
    impact:'Production-ready architecture with 9 relational models, OTP verification, rate limiting, CSRF & brute-force protection.',
    tech:['Python','Django','Gemini API','SQLite','REST APIs'],
    techIcons:[`${DEVICON}/python/python-original.svg`,`${DEVICON}/django/django-plain.svg`,'https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg',`${DEVICON}/sqlite/sqlite-original.svg`],
    github:'https://github.com/devyansh770-hue/AIStudyAssistant',
    live:'https://aistudyassistant.tech/',
    image:'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=700&h=400&fit=crop&auto=format&q=80',
  },
  {
    name:'ArogyaCheck',emoji:'🏥',date:'Feb – Mar 2026',color:'6,255,165',tag:'HEALTH TECH · DATA SCIENCE',priority:4,
    problem:'68% of rural Indians have zero access to preventive disease screening — no doctors, no tools, no early warnings.',
    solution:'Full-stack Django health platform with a multi-factor risk engine analyzing 15+ parameters (age, BMI, family history, lifestyle) for diabetes, hypertension, and heart disease.',
    impact:'80% faster load time (35s → 7s) optimized for 2G networks. 3 user roles. Deployed on low-end devices in the field.',
    tech:['Python','Django','Plotly','Matplotlib','Bootstrap','SQLite'],
    techIcons:[`${DEVICON}/python/python-original.svg`,`${DEVICON}/django/django-plain.svg`,`${DEVICON}/bootstrap/bootstrap-original.svg`,`${DEVICON}/sqlite/sqlite-original.svg`],
    github:'https://github.com/jyotsnak1603/arogyacheck',
    image:'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&h=400&fit=crop&auto=format&q=80',
  },
  {
    name:'StackQora',emoji:'⚡',date:'Jan – Mar 2026',color:'255,190,11',tag:'FULL STACK',priority:5,
    problem:'Developers drown in scattered documentation with no personal note system, no progress tracking, no unified search.',
    solution:'Next.js knowledge hub — 30+ pages, scroll-spy TOC, live global search, dark/light theme, persistent notes via localStorage.',
    impact:'3-column documentation layout. Real-time progress tracker. 100% client-side, lightning fast.',
    tech:['Next.js','JavaScript','Tailwind CSS','localStorage'],
    techIcons:[`${DEVICON}/nextjs/nextjs-original.svg`,`${DEVICON}/javascript/javascript-original.svg`,`${DEVICON}/tailwindcss/tailwindcss-original.svg`],
    github:'https://github.com/jyotsnak1603/stackqora',
    image:'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700&h=400&fit=crop&auto=format&q=80',
  },
  {
    name:'Research Publication Manager',emoji:'📚',date:'Jun – Jul 2025',color:'131,56,236',tag:'DATABASE',priority:6,
    problem:'100+ faculty and students had no centralized system for managing, tracking, or analyzing research publications.',
    solution:'Streamlit frontend + Oracle DB + PL/SQL automation — role-based access, duplicate detection, audit logging, interactive analytics.',
    impact:'85% reduction in data entry errors. Processes 500+ publication records with sub-second query time.',
    tech:['Python','Oracle Database','PL/SQL','Streamlit','Plotly'],
    techIcons:[`${DEVICON}/python/python-original.svg`,`${DEVICON}/oracle/oracle-original.svg`,'https://streamlit.io/images/brand/streamlit-mark-color.svg'],
    github:'https://github.com/jyotsnak1603/research-publication-manager',
    image:'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=700&h=400&fit=crop&auto=format&q=80',
  },
  {
    name:'Crime Incidents Dashboard',emoji:'🔍',date:'Dec 2025',color:'255,0,110',tag:'DATA SCIENCE',priority:7,
    problem:'Crime data sat in raw spreadsheets — no patterns, no insights, no way to support public safety decisions visually.',
    solution:'Multi-page Power BI dashboard with DAX measures, Power Query cleaning, slicers, trend analysis, weapon & victim visualization.',
    impact:'Enabled data-driven insights across time, location, offense type and demographics for better decision-making.',
    tech:['Power BI','DAX','Power Query','Data Modeling'],
    techIcons:[`${DEVICON}/windows8/windows8-original.svg`],
    github:'https://github.com/jyotsnak1603/Crime-Incidents-Analysis-Dashboard',
    image:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&h=400&fit=crop&auto=format&q=80',
  },
  {
    name:'Real-Time Process Monitor',emoji:'⚙️',date:'Mar 2025',color:'255,120,0',tag:'SYSTEMS',priority:8,
    problem:'System admins lacked real-time visibility into CPU/memory and process scheduling efficiency on live systems.',
    solution:'Python dashboard implementing EDF scheduling with live resource graphs and comparison against Round Robin and FCFS.',
    impact:'Instant performance issue detection, visual CPU & memory optimization for system administrators.',
    tech:['Python','EDF Algorithm','Matplotlib','psutil'],
    techIcons:[`${DEVICON}/python/python-original.svg`,`${DEVICON}/matplotlib/matplotlib-original.svg`],
    github:'https://github.com/jyotsnak1603/Real-Time-Process-Monitoring-Dashboard',
    image:'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=700&h=400&fit=crop&auto=format&q=80',
  },
]

export default function Projects() {
  const { colors } = useTheme()
  const [active, setActive] = useState(0)
  const [modal, setModal] = useState(false)
  const proj = projects[active]

  return (
    <div style={{
      minHeight:'100vh',display:'flex',flexDirection:'column',
      alignItems:'center',justifyContent:'center',
      padding:'80px 20px 100px',background:'transparent',
      position:'relative',
    }}>
      <div style={{width:'100%',maxWidth:'1100px',zIndex:10}}>

        {/* Header */}
        <div style={{textAlign:'center',marginBottom:'36px'}}>
          <div className="level-badge">LEVEL 02 — COMPLETED QUESTS</div>
          <h2 className="section-title" style={{color:colors.accent2,textShadow:`0 0 20px ${colors.accent2}`}}>
            MISSION LOGS
          </h2>
          <p style={{fontFamily:'Rajdhani,sans-serif',fontSize:'0.9rem',letterSpacing:'2px',color:colors.textMuted}}>
            EIGHT BATTLES FOUGHT. EIGHT PROBLEMS SOLVED.
          </p>
        </div>

        {/* Project selector */}
        <div style={{display:'flex',gap:'8px',flexWrap:'wrap',justifyContent:'center',marginBottom:'28px'}}>
          {projects.map((p,i)=>(
            <button key={p.name} onClick={()=>{setActive(i);setModal(false)}} style={{
              fontFamily:'Orbitron,monospace',fontSize:'1.1rem',letterSpacing:'1px',
              padding:'6px 14px',cursor:'none',transition:'all 0.3s',
              border:`1px solid rgba(${p.color},${active===i?'0.8':'0.22'})`,
              background:active===i?`rgba(${p.color},0.14)`:'transparent',
              color:active===i?`rgb(${p.color})`:colors.textMuted,
              clipPath:'polygon(5px 0%,100% 0%,calc(100% - 5px) 100%,0% 100%)',
              boxShadow:active===i?`0 0 12px rgba(${p.color},0.3)`:'none',
            }}>
              {p.emoji} {p.name.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Main card */}
        <div key={proj.name} style={{
          display:'grid',gridTemplateColumns:'1fr 1fr',gap:'0',
          border:`1px solid rgba(${proj.color},0.35)`,
          borderRadius:'4px',overflow:'hidden',
          boxShadow:`0 0 40px rgba(${proj.color},0.1)`,
          animation:'fadeInScale 0.35s ease-out',
          minHeight:'360px',
        }}>
          {/* Image panel */}
          <div style={{position:'relative',overflow:'hidden'}}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={proj.image} alt={proj.name} style={{
              width:'100%',height:'100%',objectFit:'cover',minHeight:'300px',
              filter:'saturate(0.55) brightness(0.65)',transition:'filter 0.4s',
            }}/>
            <div style={{position:'absolute',inset:0,background:`linear-gradient(135deg,rgba(2,8,24,0.4),rgba(${proj.color},0.12))`}}/>
            {/* Tag */}
            <div style={{
              position:'absolute',top:'16px',left:'16px',
              fontFamily:'Orbitron,monospace',fontSize:'1.1rem',letterSpacing:'3px',
              padding:'4px 12px',background:`rgba(${proj.color},0.22)`,
              border:`1px solid rgba(${proj.color},0.55)`,color:`rgb(${proj.color})`,
              clipPath:'polygon(5px 0%,100% 0%,calc(100% - 5px) 100%,0% 100%)',
            }}>{proj.tag}</div>
            {/* Priority */}
            <div style={{
              position:'absolute',bottom:'16px',right:'16px',
              fontFamily:'Orbitron,monospace',fontSize:'3rem',fontWeight:900,
              color:`rgba(${proj.color},0.13)`,
            }}>#{proj.priority}</div>
            {/* Tech icon row overlaid */}
            <div style={{
              position:'absolute',bottom:'16px',left:'16px',
              display:'flex',gap:'6px',
            }}>
              {proj.techIcons.slice(0,4).map((ico,i)=>(
                <div key={i} style={{
                  width:'28px',height:'28px',borderRadius:'50%',
                  background:'rgba(0,0,0,0.6)',border:'1px solid rgba(255,255,255,0.2)',
                  display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden',
                  backdropFilter:'blur(4px)',
                }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ico} alt="" style={{width:'18px',height:'18px',objectFit:'contain'}}/>
                </div>
              ))}
            </div>
          </div>

          {/* Details panel */}
          <div style={{
            padding:'28px 28px 24px',
            background:`rgba(${proj.color},0.03)`,
            display:'flex',flexDirection:'column',gap:'12px',
          }}>
            <div style={{fontFamily:'Orbitron,monospace',fontSize:'1.1rem',letterSpacing:'3px',color:`rgb(${proj.color})`}}>
              {proj.emoji} {proj.date}
            </div>
            <h3 style={{fontFamily:'Orbitron,monospace',fontSize:'clamp(0.95rem,2vw,1.3rem)',fontWeight:700,color:colors.text,lineHeight:1.3}}>
              {proj.name}
            </h3>

            {/* Problem */}
            <div>
              <div style={{fontFamily:'Orbitron,monospace',fontSize:'0.5rem',letterSpacing:'2px',color:'#ff006e',marginBottom:'5px'}}>⚠ PROBLEM</div>
              <p style={{fontFamily:'Rajdhani,sans-serif',fontSize:'1.1rem',color:colors.textMuted,lineHeight:1.6}}>{proj.problem}</p>
            </div>

            {/* Solution */}
            <div>
              <div style={{fontFamily:'Orbitron,monospace',fontSize:'0.5rem',letterSpacing:'2px',color:'#06ffa5',marginBottom:'5px'}}>✓ SOLUTION</div>
              <p style={{fontFamily:'Rajdhani,sans-serif',fontSize:'1.1rem',color:colors.textMuted,lineHeight:1.6}}>{proj.solution}</p>
            </div>

            {/* Tech pills */}
            <div style={{display:'flex',flexWrap:'wrap',gap:'6px'}}>
              {proj.tech.map(t=>(
                <span key={t} style={{
                  fontFamily:'Orbitron,monospace',fontSize:'1rem',letterSpacing:'1px',
                  padding:'3px 10px',border:`1px solid rgba(${proj.color},0.3)`,
                  color:`rgba(${proj.color},0.8)`,background:`rgba(${proj.color},0.06)`,
                  clipPath:'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)',
                }}>{t}</span>
              ))}
            </div>

            {/* Buttons */}
            <div style={{display:'flex',gap:'10px',flexWrap:'wrap',marginTop:'auto',paddingTop:'8px'}}>
              <button
                onClick={()=>setModal(true)}
                style={{
                  fontFamily:'Orbitron,monospace',fontSize:'1.1rem',letterSpacing:'2px',
                  padding:'8px 18px',border:`1px solid rgba(${proj.color},0.6)`,
                  background:`rgba(${proj.color},0.1)`,color:`rgb(${proj.color})`,
                  cursor:'none',clipPath:'polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%)',
                  transition:'all 0.3s',
                }}
              >
                📋 VIEW DETAILS
              </button>
              <a href={proj.github} target="_blank" rel="noopener noreferrer" 
                aria-label={`View ${proj.name} on GitHub`}
                style={{
                fontFamily:'Orbitron,monospace',fontSize:'1.1rem',letterSpacing:'2px',
                padding:'8px 18px',border:'1px solid rgba(255,255,255,0.2)',
                background:'rgba(255,255,255,0.04)',color:colors.textMuted,
                textDecoration:'none',cursor:'none',
                clipPath:'polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%)',
                transition:'all 0.3s',
              }}>
                🐙 GITHUB
              </a>
              {proj.live && (
                <a href={proj.live} target="_blank" rel="noopener noreferrer" 
                  aria-label={`View ${proj.name} Live`}
                  style={{
                  fontFamily:'Orbitron,monospace',fontSize:'1.1rem',letterSpacing:'2px',
                  padding:'8px 18px',border:`1px solid rgba(${proj.color},0.6)`,
                  background:`rgba(${proj.color},0.15)`,color:`rgb(${proj.color})`,
                  textDecoration:'none',cursor:'none',
                  clipPath:'polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%)',
                  transition:'all 0.3s',
                }}>
                  🚀 LIVE DEMO
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Dot nav */}
        <div style={{display:'flex',justifyContent:'center',gap:'10px',marginTop:'20px'}}>
          {projects.map((_,i)=>(
            <button key={i} onClick={()=>{setActive(i);setModal(false)}} style={{
              width:active===i?'20px':'7px',height:'7px',borderRadius:'4px',border:'none',
              background:active===i?`rgb(${projects[i].color})`:'rgba(255,255,255,0.2)',
              cursor:'none',transition:'all 0.3s',
              boxShadow:active===i?`0 0 8px rgb(${projects[i].color})`:'none',
            }}/>
          ))}
        </div>
      </div>

      {/* ─── DETAIL MODAL ─── */}
      {modal && (
        <div
          onClick={()=>setModal(false)}
          style={{
            position:'fixed',inset:0,zIndex:800,
            background:'rgba(2,8,24,0.85)',backdropFilter:'blur(10px)',
            display:'flex',alignItems:'center',justifyContent:'center',
            padding:'20px',
          }}
        >
          <div
            onClick={e=>e.stopPropagation()}
            style={{
              width:'100%',maxWidth:'640px',
              background:colors.bgMid||'#041030',
              border:`1px solid rgba(${proj.color},0.45)`,
              padding:'36px',
              boxShadow:`0 0 60px rgba(${proj.color},0.18)`,
              animation:'fadeInScale 0.3s ease-out',
              clipPath:'polygon(14px 0%,100% 0%,calc(100% - 14px) 100%,0% 100%)',
              maxHeight:'85vh',overflowY:'auto',
            }}
          >
            {/* Close */}
            <button onClick={()=>setModal(false)} style={{
              position:'absolute',top:'16px',right:'20px',
              fontFamily:'Orbitron,monospace',fontSize:'0.6rem',letterSpacing:'2px',
              background:'transparent',border:`1px solid rgba(${proj.color},0.4)`,
              color:`rgb(${proj.color})`,cursor:'none',padding:'4px 12px',
            }}>✕ CLOSE</button>

            <div style={{fontFamily:'Orbitron,monospace',fontSize:'1.1rem',letterSpacing:'3px',color:`rgb(${proj.color})`,marginBottom:'10px'}}>
              {proj.emoji} {proj.tag} · {proj.date}
            </div>
            <h3 style={{fontFamily:'Orbitron,monospace',fontSize:'1.4rem',fontWeight:700,color:colors.text,marginBottom:'20px'}}>
              {proj.name}
            </h3>

            {[
              {label:'⚠ PROBLEM',color:'#ff006e',text:proj.problem},
              {label:'✓ SOLUTION',color:'#06ffa5',text:proj.solution},
              {label:'📈 IMPACT',color:`rgb(${proj.color})`,text:proj.impact},
            ].map(row=>(
              <div key={row.label} style={{marginBottom:'18px'}}>
                <div style={{fontFamily:'Orbitron,monospace',fontSize:'1.1rem',letterSpacing:'2px',color:row.color,marginBottom:'6px'}}>{row.label}</div>
                <p style={{fontFamily:'Rajdhani,sans-serif',fontSize:'1.1rem',color:colors.textMuted,lineHeight:1.7}}>{row.text}</p>
              </div>
            ))}

            {/* Tech stack with icons */}
            <div style={{marginBottom:'20px'}}>
              <div style={{fontFamily:'Orbitron,monospace',fontSize:'1.1rem',letterSpacing:'2px',color:colors.textMuted,marginBottom:'12px'}}>🔧 TECH STACK</div>
              <div style={{display:'flex',flexWrap:'wrap',gap:'8px'}}>
                {proj.tech.map((t,i)=>(
                  <div key={t} style={{
                    display:'flex',alignItems:'center',gap:'6px',
                    padding:'6px 14px',border:`1px solid rgba(${proj.color},0.35)`,
                    background:`rgba(${proj.color},0.08)`,
                    clipPath:'polygon(5px 0%,100% 0%,calc(100% - 5px) 100%,0% 100%)',
                  }}>
                    {proj.techIcons[i] && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={proj.techIcons[i]} alt="" style={{width:'16px',height:'16px',objectFit:'contain'}}/>
                    )}
                    <span style={{fontFamily:'Orbitron,monospace',fontSize:'1.1rem',letterSpacing:'1px',color:`rgb(${proj.color})`}}>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{display:'flex',gap:'12px',flexWrap:'wrap'}}>
              <a href={proj.github} target="_blank" rel="noopener noreferrer" className="game-btn" 
                aria-label={`View ${proj.name} repository on GitHub`}
                style={{
                display:'inline-flex',alignItems:'center',gap:'8px',
                textDecoration:'none',fontSize:'1.1rem',
              }}>
                🐙 VIEW ON GITHUB
              </a>
              {proj.live && (
                <a href={proj.live} target="_blank" rel="noopener noreferrer" className="game-btn" 
                  aria-label={`View ${proj.name} Live Demo`}
                  style={{
                  display:'inline-flex',alignItems:'center',gap:'8px',
                  textDecoration:'none',fontSize:'1.1rem',
                  borderColor:`rgba(${proj.color},0.8)`,
                  color:`rgb(${proj.color})`
                }}>
                  🚀 LIVE DEMO
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}