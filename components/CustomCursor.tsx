'use client'
import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [dotPos, setDotPos] = useState({ x: -100, y: -100 })
  const [clicking, setClicking] = useState(false)

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setPos({ x: e.clientX - 10, y: e.clientY - 10 })
      setTimeout(() => setDotPos({ x: e.clientX - 3, y: e.clientY - 3 }), 60)
    }
    const down = () => setClicking(true)
    const up = () => setClicking(false)
    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
    }
  }, [])

  return (
    <>
      <div className="custom-cursor" style={{
        left: pos.x, top: pos.y,
        transform: clicking ? 'scale(0.7)' : 'scale(1)',
        transition: 'transform 0.1s ease, border-color 0.2s',
      }} />
      <div className="custom-cursor-dot" style={{ left: dotPos.x, top: dotPos.y }} />
    </>
  )
}
