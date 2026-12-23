import { useEffect, useRef } from 'react'

interface Point {
  x: number
  y: number
  size: number
  phase: number
  depth: number
}

const POINTS: Point[] = Array.from({ length: 76 }, (_, index) => ({
  x: ((index * 71 + 23) % 193) / 193,
  y: ((index * 47 + 61) % 211) / 211,
  size: 0.45 + ((index * 19) % 9) / 7,
  phase: index * 0.61,
  depth: 0.25 + ((index * 23) % 12) / 14,
}))

function drawAtmosphere(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  pointerX: number,
  pointerY: number,
) {
  context.clearRect(0, 0, width, height)

  const blueGlow = context.createRadialGradient(width * 0.8 + pointerX * 40, height * 0.12 + pointerY * 20, 0, width * 0.8, height * 0.12, width * 0.6)
  blueGlow.addColorStop(0, 'rgba(37, 99, 235, 0.1)')
  blueGlow.addColorStop(0.55, 'rgba(14, 116, 144, 0.035)')
  blueGlow.addColorStop(1, 'rgba(2, 6, 23, 0)')
  context.fillStyle = blueGlow
  context.fillRect(0, 0, width, height)

  const cyanGlow = context.createRadialGradient(width * 0.08 + pointerX * 20, height * 0.76 + pointerY * 32, 0, width * 0.08, height * 0.76, width * 0.46)
  cyanGlow.addColorStop(0, 'rgba(8, 145, 178, 0.06)')
  cyanGlow.addColorStop(1, 'rgba(2, 6, 23, 0)')
  context.fillStyle = cyanGlow
  context.fillRect(0, 0, width, height)

  POINTS.forEach((point, index) => {
    const x = point.x * width + pointerX * point.depth * 22
    const y = point.y * height + pointerY * point.depth * 16
    const pulse = (Math.sin(time / (800 + index * 13) + point.phase) + 1) / 2
    const alpha = 0.05 + pulse * 0.2 * point.depth
    const size = point.size * (0.65 + pulse * 0.5)
    context.fillStyle = `rgba(186, 230, 253, ${alpha.toFixed(3)})`
    context.beginPath()
    context.arc(x, y, size, 0, Math.PI * 2)
    context.fill()
  })

  const centerX = width * 0.53 + pointerX * 10
  const centerY = height * 0.48 + pointerY * 8
  const orbitRadius = Math.min(width, height) * 0.3
  context.save()
  context.translate(centerX, centerY)
  context.rotate(-0.12 + Math.sin(time / 7000) * 0.02)
  for (let index = 0; index < 3; index += 1) {
    context.strokeStyle = `rgba(56, 189, 248, ${0.045 - index * 0.01})`
    context.lineWidth = 1
    context.beginPath()
    context.ellipse(0, 0, orbitRadius * (1 + index * 0.22), orbitRadius * (0.25 + index * 0.08), 0, 0, Math.PI * 2)
    context.stroke()
  }
  context.restore()
}

export default function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const frameRef = useRef<number | null>(null)
  const pointerRef = useRef({ x: 0, y: 0 })
  const smoothRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let mounted = true
    let width = 0
    let height = 0

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.max(1, Math.round(width * ratio))
      canvas.height = Math.max(1, Math.round(height * ratio))
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const render = (time: number) => {
      if (!mounted) return
      const target = pointerRef.current
      const smooth = smoothRef.current
      smooth.x += (target.x - smooth.x) * (reducedMotion ? 0 : 0.04)
      smooth.y += (target.y - smooth.y) * (reducedMotion ? 0 : 0.04)
      drawAtmosphere(context, width, height, reducedMotion ? 12000 : time, smooth.x, smooth.y)
      if (!reducedMotion) frameRef.current = window.requestAnimationFrame(render)
    }

    const onPointerMove = (event: PointerEvent) => {
      pointerRef.current = {
        x: (event.clientX / window.innerWidth - 0.5) * 2,
        y: (event.clientY / window.innerHeight - 0.5) * 2,
      }
    }
    const onPointerLeave = () => {
      pointerRef.current = { x: 0, y: 0 }
    }
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches
      if (reducedMotion && frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current)
        frameRef.current = null
        render(performance.now())
      }
      if (!reducedMotion && frameRef.current === null) frameRef.current = window.requestAnimationFrame(render)
    }

    resize()
    render(performance.now())
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerleave', onPointerLeave)
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      mounted = false
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
      motionQuery.removeEventListener('change', onMotionChange)
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current)
    }
  }, [])

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />
}
