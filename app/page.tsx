'use client'
import { useState, useCallback } from 'react'
import { ThemeProvider } from '@/components/ThemeContext'
import StarsCanvas from '@/components/StarsCanvas'
import CustomCursor from '@/components/CustomCursor'
import ThemeToggle from '@/components/ThemeToggle'
import Intro from '@/components/Intro'
import NavHUD from '@/components/NavHUD'
import SectionNav from '@/components/SectionNav'
import RunnerTransition from '@/components/RunnerTransition'
import Journey from '@/components/Journey'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Training from '@/components/Training'
import Achievements from '@/components/Achievements'
import Education from '@/components/Education'
import Contact from '@/components/Contact'

const SECTIONS = [
  { id:'journey',      name:'My Journey',    component:Journey      },
  { id:'skills',       name:'Tech Arsenal',  component:Skills       },
  { id:'projects',     name:'Mission Logs',  component:Projects     },
  { id:'training',     name:'Training Arc',  component:Training     },
  { id:'achievements', name:'Badges',        component:Achievements },
  { id:'education',    name:'Origin Story',  component:Education    },
  { id:'contact',      name:'Contact',       component:Contact      },
]

function Portfolio() {
  const [gameStarted, setGameStarted] = useState(false)
  const [currentSection, setCurrentSection] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [transitionDir, setTransitionDir] = useState<'forward'|'back'>('forward')
  const [pendingSection, setPendingSection] = useState<number|null>(null)

  const goToSection = useCallback((idx:number, dir:'forward'|'back') => {
    if (isTransitioning) return
    setTransitionDir(dir)
    setPendingSection(idx)
    setIsTransitioning(true)
  }, [isTransitioning])

  const handleTransitionComplete = useCallback(() => {
    if (pendingSection !== null) { setCurrentSection(pendingSection); setPendingSection(null) }
    setIsTransitioning(false)
  }, [pendingSection])

  const CurrentComponent = SECTIONS[currentSection].component

  return (
    <main style={{position:'relative',minHeight:'100vh',overflow:'hidden'}}>
      <StarsCanvas />
      <CustomCursor />

      {/* Scanlines */}
      <div style={{
        position:'fixed',inset:0,zIndex:5,pointerEvents:'none',
        backgroundImage:'repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.05) 2px,rgba(0,0,0,0.05) 4px)',
      }}/>

      {/* Background city ambience — boosted opacity */}
      <div style={{position:'fixed',inset:0,zIndex:1,pointerEvents:'none',overflow:'hidden'}}>
        <div style={{position:'absolute',top:'35%',left:0,right:0,height:'1px',background:'linear-gradient(90deg,transparent,rgba(0,245,255,0.18),transparent)'}}/>
        <div style={{position:'absolute',top:'65%',left:0,right:0,height:'1px',background:'linear-gradient(90deg,transparent,rgba(131,56,236,0.15),transparent)'}}/>
        {[0,1,2].map(i=>(
          <div key={i} style={{
            position:'absolute',top:`${12+i*22}%`,
            width:`${80+i*35}px`,height:`${18+i*5}px`,borderRadius:'40px',
            background:`rgba(${i%2===0?'0,245,255':'131,56,236'},0.06)`,
            border:`1px solid rgba(${i%2===0?'0,245,255':'131,56,236'},0.15)`,
            animation:`floatCloud ${28+i*10}s linear infinite`,animationDelay:`${-i*8}s`,filter:'blur(1px)',
          }}/>
        ))}
      </div>

      {/* Theme toggle — always visible */}
      <ThemeToggle />

      {/* INTRO */}
      {!gameStarted && (
        <div style={{position:'relative',zIndex:10}}>
          <Intro onStart={()=>setGameStarted(true)} />
        </div>
      )}

      {/* MAIN PORTFOLIO */}
      {gameStarted && (
        <div style={{position:'relative',zIndex:10}}>
          <NavHUD
            currentSection={currentSection}
            totalSections={SECTIONS.length}
            sectionNames={SECTIONS.map(s=>s.name)}
            onNext={()=>{ if(currentSection<SECTIONS.length-1) goToSection(currentSection+1,'forward') }}
            onBack={()=>{ 
              if(currentSection>0) goToSection(currentSection-1,'back')
              else setGameStarted(false)
            }}
          />
          <SectionNav
            currentSection={currentSection}
            onNavigate={(idx) => {
              if (idx === currentSection) return
              goToSection(idx, idx > currentSection ? 'forward' : 'back')
            }}
          />
          <div key={currentSection} style={{animation:'fadeInScale 0.5s ease-out',minHeight:'100vh'}}>
            <CurrentComponent />
          </div>
          {isTransitioning && (
            <RunnerTransition direction={transitionDir} onComplete={handleTransitionComplete} />
          )}
        </div>
      )}
    </main>
  )
}

export default function Home() {
  return (
    <ThemeProvider>
      <Portfolio />
    </ThemeProvider>
  )
}