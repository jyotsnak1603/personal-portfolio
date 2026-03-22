'use client'
import { useEffect, useRef } from 'react'

export default function StarsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const stars: { x: number; y: number; r: number; alpha: number; speed: number; twinkle: number }[] = []
    for (let i = 0; i < 280; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.4,
        alpha: Math.random(),
        speed: Math.random() * 0.025 + 0.006,
        twinkle: Math.random() * Math.PI * 2,
      })
    }

    // Nebula orbs — more visible
    const nebulae = [
      { x: canvas.width * 0.1, y: canvas.height * 0.2, r: 250, color: 'rgba(0,245,255,0.09)' },
      { x: canvas.width * 0.8, y: canvas.height * 0.4, r: 300, color: 'rgba(131,56,236,0.11)' },
      { x: canvas.width * 0.5, y: canvas.height * 0.7, r: 220, color: 'rgba(255,0,110,0.08)' },
      { x: canvas.width * 0.3, y: canvas.height * 0.6, r: 180, color: 'rgba(255,190,11,0.05)' },
    ]

    let frame = 0
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Sky gradient — pure black base matching new theme
      const bg = ctx.createLinearGradient(0, 0, 0, canvas.height)
      bg.addColorStop(0, '#000000')
      bg.addColorStop(0.5, '#050510')
      bg.addColorStop(1, '#000000')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Nebulae
      nebulae.forEach(n => {
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r)
        grad.addColorStop(0, n.color)
        grad.addColorStop(1, 'transparent')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      })

      // Stars
      stars.forEach(s => {
        s.twinkle += s.speed
        s.alpha = 0.4 + 0.6 * Math.abs(Math.sin(s.twinkle))
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${s.alpha})`
        ctx.fill()

        // Occasional bright stars with cross flare
        if (s.r > 1.2) {
          ctx.strokeStyle = `rgba(200,240,255,${s.alpha * 0.4})`
          ctx.lineWidth = 0.5
          ctx.beginPath()
          ctx.moveTo(s.x - s.r * 3, s.y)
          ctx.lineTo(s.x + s.r * 3, s.y)
          ctx.moveTo(s.x, s.y - s.r * 3)
          ctx.lineTo(s.x, s.y + s.r * 3)
          ctx.stroke()
        }
      })

      // Horizontal scan line effect (subtle)
      if (frame % 3 === 0) {
        const scanY = (frame * 2) % canvas.height
        const scanGrad = ctx.createLinearGradient(0, scanY - 2, 0, scanY + 2)
        scanGrad.addColorStop(0, 'transparent')
        scanGrad.addColorStop(0.5, 'rgba(0,245,255,0.03)')
        scanGrad.addColorStop(1, 'transparent')
        ctx.fillStyle = scanGrad
        ctx.fillRect(0, scanY - 2, canvas.width, 4)
      }

      frame++
      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return <canvas ref={canvasRef} id="stars-canvas" />
}