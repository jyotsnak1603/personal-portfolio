'use client'
import { useState, useEffect } from 'react'
import { useTheme } from './ThemeContext'

const D = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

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
  { n:'LangGraph',  l:'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg', v:85, g:'AI Frameworks', c:'#FF5722' },
  { n:'CrewAI',     l:'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg', v:82, g:'AI Frameworks', c:'#FF9800' },
  { n:'n8n',        l:'https://raw.githubusercontent.com/n8n-io/n8n/master/assets/n8n-logo.png', v:80, g:'AI Frameworks', c:'#EA4335' },
  { n:'MCP',        l:'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/json/json-original.svg', v:85, g:'AI Frameworks', c:'#4CAF50' },
  { n:'Cursor',     l:'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg', v:90, g:'AI Frameworks', c:'#2196F3' },
  { n:'Vector DBs', l:'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg', v:88, g:'AI Frameworks', c:'#3F51B5' },
  { n:'Claude 3',   l:'https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/logo.png', v:90, g:'AI Models', c:'#D32F2F' },
  { n:'GPT-4',      l:'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg', v:92, g:'AI Models', c:'#10A37F' },
  { n:'Gemini',     l:'https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg', v:90, g:'AI Models', c:'#1976D2' },
  { n:'LLaMA',      l:'https://upload.wikimedia.org/wikipedia/commons/a/ab/Meta-Logo.png', v:85, g:'AI Models', c:'#1877F2' },
  { n:'Mistral',    l:'https://raw.githubusercontent.com/mistralai/mistral-src/main/mistral_logo.png', v:82, g:'AI Models', c:'#F57C00' },
]

const GROUPS = ['Languages', 'Frameworks', 'AI Frameworks', 'AI Models', 'Data & AI', 'Database', 'Tools']
const GCOL: Record<string,string> = {
  'Languages':'#4FC3F7','Frameworks':'#00E676','AI Frameworks':'#FF9800','AI Models':'#10A37F','Data & AI':'#CE93D8','Database':'#EF5350','Tools':'#FF7043'
}

const SOCIALS = [
  { icon:'🐙', label:'GitHub',     url:'https://github.com/jyotsnak1603',                          c:'#E0E0E0' },
  { icon:'💼', label:'LinkedIn',   url:'https://www.linkedin.com/in/jyotsna-chaudhary-0a165828a/', c:'#29B6F6' },
  { icon:'🔥', label:'LeetCode',   url:'https://leetcode.com/u/jyotsna16/',                        c:'#FFA116' },
  { icon:'⚡', label:'HackerRank', url:'https://www.hackerrank.com/profile/jyotsnak1603',           c:'#00E676' },
  { icon:'👨‍🍳',label:'CodeChef',  url:'https://www.codechef.com/users/jyotsnak16',                c:'#FFB74D' },
]

export default function Skills() {
  const { colors } = useTheme()
  const [vis, setVis] = useState(false)

  useEffect(() => { setTimeout(() => setVis(true), 100) }, [])

  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'80px 20px', background:'transparent' }}>
      
      {/* Header */}
      <div style={{ textAlign:'center', marginBottom:'60px', zIndex: 10 }}>
        <div className="level-badge" style={{ marginBottom: '16px' }}>LEVEL 01 — TECH ARSENAL</div>
        <h2 className="section-title neon-cyan">MY STACK</h2>
        <p style={{ fontFamily:'Rajdhani,sans-serif', fontSize:'1.1rem', letterSpacing:'1px', color:colors.textMuted, marginTop:'16px', maxWidth: '600px', marginInline: 'auto' }}>
          Technologies and tools I use to engineer robust, scalable applications.
        </p>
      </div>

      {/* Clean Category Layout */}
      <div style={{ 
        width: '100%', 
        maxWidth: '1000px', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '48px',
        opacity: vis ? 1 : 0,
        transform: vis ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
      }}>
        {GROUPS.map((groupName, groupIdx) => {
          const groupSkills = ALL_SKILLS.filter(s => s.g === groupName);
          const color = GCOL[groupName];
          
          return (
            <div key={groupName} style={{ 
              animation: `fadeInUp 0.5s ease forwards ${groupIdx * 0.1}s`,
              opacity: 0,
            }}>
              {/* Category Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                <h3 style={{ fontFamily: 'Orbitron,monospace', fontSize: '1.4rem', fontWeight: 700, color: '#fff', margin: 0, letterSpacing: '2px' }}>
                  {groupName.toUpperCase()}
                </h3>
                <div style={{ flex: 1, height: '1px', background: `linear-gradient(90deg, ${color}80, transparent)` }} />
              </div>

              {/* Skill Chips Container */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                {groupSkills.map((s) => (
                  <div key={s.n} className="skill-chip" style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    padding: '12px 20px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.borderColor = s.c;
                    e.currentTarget.style.boxShadow = `0 4px 15px ${s.c}30`;
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.l} alt={s.n} style={{
                      width: 28, height: 28, objectFit: 'contain',
                      filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.4))',
                      transition: 'transform 0.3s'
                    }} 
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                    onError={e=>{
                      e.currentTarget.style.display='none'
                      const p=e.currentTarget.parentElement
                      if(p&&!p.querySelector('.fb')){
                        const d=document.createElement('div')
                        d.className='fb'
                        d.style.cssText=`font-family:Orbitron,monospace;font-size:1rem;font-weight:900;color:${s.c};`
                        d.textContent=s.n.slice(0,2).toUpperCase()
                        p.insertBefore(d, p.firstChild)
                      }
                    }}/>
                    <span style={{
                      fontFamily: 'Inter, sans-serif', fontSize: '1rem', fontWeight: 600,
                      color: 'rgba(255,255,255,0.9)', letterSpacing: '0.5px'
                    }}>
                      {s.n}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Global animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />

      {/* Social links */}
      <div style={{ display:'flex', alignItems:'center', gap:'12px', margin:'80px 0 24px', width: '100%', maxWidth: '800px', zIndex: 10 }}>
        <div style={{ flex:1, height:'1px', background:'linear-gradient(90deg,rgba(0,245,255,0.2),transparent)' }}/>
        <div style={{ fontFamily:'Orbitron,monospace', fontSize:'0.75rem', letterSpacing:'4px', color:'rgba(0,245,255,0.5)' }}>◈ CONNECT ◈</div>
        <div style={{ flex:1, height:'1px', background:'linear-gradient(270deg,rgba(0,245,255,0.2),transparent)' }}/>
      </div>
      <div style={{ display:'flex', gap:'16px', flexWrap:'wrap', justifyContent:'center', zIndex: 10 }}>
        {SOCIALS.map((s,i) => (
          <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" 
            aria-label={`Visit my ${s.label}`}
            style={{
            display:'flex', alignItems:'center', gap:'10px', padding:'12px 24px',
            background:`${s.c}12`, border:`1px solid ${s.c}45`,
            color:s.c, fontFamily:'Orbitron,monospace', fontSize:'0.8rem',
            letterSpacing:'1px', textDecoration:'none',
            borderRadius:'8px', transition:'all 0.3s ease',
          }}
          onMouseEnter={e=>{
              e.currentTarget.style.boxShadow=`0 0 15px ${s.c}40`;
              e.currentTarget.style.background=`${s.c}20`;
              e.currentTarget.style.transform='translateY(-2px)';
          }}
          onMouseLeave={e=>{
              e.currentTarget.style.boxShadow='none';
              e.currentTarget.style.background=`${s.c}12`;
              e.currentTarget.style.transform='translateY(0)';
          }}
          >
            <span style={{fontSize:'1.2rem'}}>{s.icon}</span>{s.label.toUpperCase()}
          </a>
        ))}
      </div>

    </div>
  )
}