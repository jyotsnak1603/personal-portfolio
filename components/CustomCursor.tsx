'use client'
import { useEffect, useState } from 'react'
import { useTheme } from './ThemeContext' // Assuming ThemeContext is in the same directory or a known path

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [isHov, setIsHov] = useState(false)

  useEffect(() => {
    const update = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    const hovIn = () => setIsHov(true)
    const hovOut = () => setIsHov(false)

    window.addEventListener('mousemove', update)
    document.querySelectorAll('button, a, [role="button"]').forEach(el => {
      el.addEventListener('mouseenter', hovIn)
      el.addEventListener('mouseleave', hovOut)
    })

    return () => {
      window.removeEventListener('mousemove', update)
    }
  }, [])

  return (
    <>
      <div
        className="custom-cursor"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          transform: `translate(-50%, -50%) ${isHov ? 'scale(1.8)' : 'scale(1)'}`,
          opacity: isHov ? 0.6 : 1,
        }}
      />
      <div
        className="custom-cursor-dot"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      />
    </>
  )
}
