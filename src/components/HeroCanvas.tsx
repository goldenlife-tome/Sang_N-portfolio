import { useEffect, useRef } from 'react'

interface HeroCanvasProps {
  label: string
}

interface CanvasSize {
  width: number
  height: number
  ratio: number
}

interface Star {
  x: number
  y: number
  size: number
  depth: number
  phase: number
  speed: number
}

interface Planet {
  x: number
  y: number
  size: number
  color: string
  highlight: string
  phase: number
  speed: number
  ring?: boolean
}

const STARS: Star[] = Array.from({ length: 220 }, (_, index) => ({
  x: ((index * 83 + 17) % 211) / 211,
  y: ((index * 47 + 29) % 223) / 223,
  size: 0.35 + ((index * 17) % 11) / 7,
  depth: 0.25 + ((index * 31) % 13) / 15,
  phase: index * 0.73,
  speed: 650 + ((index * 67) % 1500),
}))

const PLANETS: Planet[] = [
  { x: 0.12, y: 0.29, size: 13, color: '#d7e7ff', highlight: '#ffffff', phase: 0.4, speed: 0.00012 },
  { x: 0.2, y: 0.51, size: 11, color: '#6ee7b7', highlight: '#ecfccb', phase: 2.8, speed: -0.00016, ring: true },
  { x: 0.81, y: 0.34, size: 15, color: '#fbbf24', highlight: '#fff7ed', phase: 1.4, speed: 0.00014 },
  { x: 0.9, y: 0.56, size: 10, color: '#fb7185', highlight: '#ffe4e6', phase: 4.2, speed: -0.00018 },
  { x: 0.68, y: 0.62, size: 22, color: '#f97316', highlight: '#fef3c7', phase: 3.1, speed: 0.0001, ring: true },
  { x: 0.29, y: 0.69, size: 9, color: '#67e8f9', highlight: '#ecfeff', phase: 5.2, speed: 0.00021 },
]

const NODES = [
  { label: 'PP', color: '#c4b5fd', phase: 0.4, radius: 0.32 },
  { label: '.NET', color: '#93c5fd', phase: 2.2, radius: 0.42 },
  { label: 'AI', color: '#5eead4', phase: 4.1, radius: 0.5 },
  { label: 'API', color: '#fde68a', phase: 5.5, radius: 0.58 },
]

function drawNebula(ctx: CanvasRenderingContext2D, width: number, height: number, time: number, shiftX: number, shiftY: number) {
  ctx.fillStyle = '#020617'
  ctx.fillRect(0, 0, width, height)

  const haze = ctx.createRadialGradient(width * 0.47 + shiftX, height * 0.56 + shiftY, 0, width * 0.47, height * 0.56, width * 0.72)
  haze.addColorStop(0, 'rgba(24, 71, 150, 0.34)')
  haze.addColorStop(0.44, 'rgba(19, 52, 122, 0.2)')
  haze.addColorStop(1, 'rgba(2, 6, 23, 0)')
  ctx.fillStyle = haze
  ctx.fillRect(0, 0, width, height)

  const blueCloud = ctx.createRadialGradient(width * 0.84 + Math.sin(time / 5200) * 20, height * 0.22, 0, width * 0.84, height * 0.22, width * 0.46)
  blueCloud.addColorStop(0, 'rgba(73, 126, 219, 0.2)')
  blueCloud.addColorStop(0.45, 'rgba(36, 78, 169, 0.08)')
  blueCloud.addColorStop(1, 'rgba(36, 78, 169, 0)')
  ctx.fillStyle = blueCloud
  ctx.fillRect(0, 0, width, height)

  const violetCloud = ctx.createRadialGradient(width * 0.14, height * 0.73 + Math.cos(time / 4100) * 16, 0, width * 0.14, height * 0.73, width * 0.38)
  violetCloud.addColorStop(0, 'rgba(79, 70, 229, 0.13)')
  violetCloud.addColorStop(1, 'rgba(79, 70, 229, 0)')
  ctx.fillStyle = violetCloud
  ctx.fillRect(0, 0, width, height)
}

function drawStars(ctx: CanvasRenderingContext2D, width: number, height: number, time: number, shiftX: number, shiftY: number) {
  ctx.save()
  ctx.translate(shiftX, shiftY)
  STARS.forEach((star) => {
    const twinkle = (Math.sin(time / star.speed + star.phase) + 1) / 2
    const alpha = 0.12 + twinkle * 0.68 * star.depth
    const size = star.size * (0.72 + twinkle * 0.54)
    const x = star.x * width
    const y = star.y * height
    ctx.fillStyle = `rgba(224, 242, 254, ${alpha.toFixed(3)})`
    ctx.beginPath()
    ctx.arc(x, y, size, 0, Math.PI * 2)
    ctx.fill()
    if (star.size > 1.45 && twinkle > 0.72) {
      ctx.strokeStyle = `rgba(191, 219, 254, ${(alpha * 0.48).toFixed(3)})`
      ctx.lineWidth = 1
      const ray = size * 4
      ctx.beginPath()
      ctx.moveTo(x - ray, y)
      ctx.lineTo(x + ray, y)
      ctx.moveTo(x, y - ray)
      ctx.lineTo(x, y + ray)
      ctx.stroke()
    }
  })
  ctx.restore()
}

function drawPlanet(ctx: CanvasRenderingContext2D, planet: Planet, width: number, height: number, time: number, shiftX: number, shiftY: number) {
  const x = planet.x * width + Math.sin(time * planet.speed + planet.phase) * 12 + shiftX
  const y = planet.y * height + Math.cos(time * planet.speed * 0.8 + planet.phase) * 8 + shiftY
  const radius = planet.size * Math.min(1.25, Math.max(0.78, width / 1200))

  ctx.save()
  ctx.shadowBlur = radius * 2.8
  ctx.shadowColor = planet.color
  const glow = ctx.createRadialGradient(x - radius * 0.35, y - radius * 0.45, 0, x, y, radius * 1.2)
  glow.addColorStop(0, planet.highlight)
  glow.addColorStop(0.28, planet.color)
  glow.addColorStop(1, '#07142e')
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.fill()
  ctx.shadowBlur = 0

  if (planet.ring) {
    ctx.strokeStyle = `${planet.color}99`
    ctx.lineWidth = 1.2
    ctx.beginPath()
    ctx.ellipse(x, y, radius * 1.9, radius * 0.52, -0.22, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.restore()
}

function drawHorizon(ctx: CanvasRenderingContext2D, width: number, height: number, shiftX: number, shiftY: number) {
  const centerX = width * 0.5 + shiftX * 0.25
  const centerY = height * 1.16 + shiftY * 0.2
  const radiusX = width * 0.84
  const radiusY = height * 0.48

  ctx.save()
  ctx.beginPath()
  ctx.moveTo(centerX - radiusX, centerY)
  ctx.ellipse(centerX, centerY, radiusX, radiusY, 0, Math.PI, Math.PI * 2)
  ctx.lineTo(centerX + radiusX, height)
  ctx.lineTo(centerX - radiusX, height)
  ctx.closePath()
  const surface = ctx.createLinearGradient(0, centerY - radiusY, 0, height)
  surface.addColorStop(0, 'rgba(25, 74, 154, 0.3)')
  surface.addColorStop(0.45, 'rgba(9, 32, 89, 0.52)')
  surface.addColorStop(1, 'rgba(2, 6, 23, 0.96)')
  ctx.fillStyle = surface
  ctx.fill()

  const edge = ctx.createLinearGradient(0, 0, width, 0)
  edge.addColorStop(0, 'rgba(56, 189, 248, 0)')
  edge.addColorStop(0.22, 'rgba(147, 197, 253, 0.6)')
  edge.addColorStop(0.5, 'rgba(224, 242, 254, 0.95)')
  edge.addColorStop(0.78, 'rgba(147, 197, 253, 0.6)')
  edge.addColorStop(1, 'rgba(56, 189, 248, 0)')
  ctx.strokeStyle = edge
  ctx.lineWidth = 1.3
  ctx.shadowBlur = 18
  ctx.shadowColor = '#93c5fd'
  ctx.beginPath()
  ctx.ellipse(centerX, centerY, radiusX, radiusY, 0, Math.PI, Math.PI * 2)
  ctx.stroke()
  ctx.shadowBlur = 0
  ctx.restore()

  ctx.save()
  ctx.translate(shiftX * 0.35, shiftY * 0.18)
  for (let index = 0; index < 5; index += 1) {
    ctx.strokeStyle = `rgba(96, 165, 250, ${0.12 - index * 0.014})`
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.ellipse(centerX, centerY + index * 24, radiusX * (0.88 + index * 0.05), radiusY * (0.92 + index * 0.025), 0, Math.PI, Math.PI * 2)
    ctx.stroke()
  }
  ctx.restore()

  const horizonGlow = ctx.createRadialGradient(width * 0.5, centerY - radiusY * 0.06, 0, width * 0.5, centerY, width * 0.42)
  horizonGlow.addColorStop(0, 'rgba(125, 211, 252, 0.34)')
  horizonGlow.addColorStop(0.32, 'rgba(96, 165, 250, 0.1)')
  horizonGlow.addColorStop(1, 'rgba(96, 165, 250, 0)')
  ctx.fillStyle = horizonGlow
  ctx.fillRect(0, centerY - radiusY * 0.5, width, radiusY * 0.7)
}

function drawNodes(ctx: CanvasRenderingContext2D, width: number, height: number, time: number, reducedMotion: boolean, shiftX: number, shiftY: number) {
  const centerX = width * 0.5 + shiftX * 0.5
  const centerY = height * 0.85 + shiftY * 0.3
  const baseRadius = Math.min(width, height) * 0.39

  NODES.forEach((node, index) => {
    const angle = (reducedMotion ? 1.3 : time * (index % 2 === 0 ? 0.00012 : -0.0001)) + node.phase
    const x = centerX + Math.cos(angle) * baseRadius * node.radius
    const y = centerY + Math.sin(angle) * baseRadius * node.radius * 0.28
    const pulse = 0.8 + (Math.sin(time / 480 + index) + 1) * 0.12

    ctx.strokeStyle = `${node.color}45`
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(centerX, centerY)
    ctx.lineTo(x, y)
    ctx.stroke()

    ctx.shadowBlur = 16
    ctx.shadowColor = node.color
    ctx.fillStyle = node.color
    ctx.beginPath()
    ctx.arc(x, y, 3.5 * pulse, 0, Math.PI * 2)
    ctx.fill()
    ctx.shadowBlur = 0

    ctx.fillStyle = 'rgba(224, 242, 254, 0.68)'
    ctx.font = '600 10px IBM Plex Mono, monospace'
    ctx.textAlign = 'center'
    ctx.fillText(node.label, x, y - 10)
  })
}

export default function HeroCanvas({ label }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const frameRef = useRef<number | null>(null)
  const sizeRef = useRef<CanvasSize>({ width: 0, height: 0, ratio: 1 })
  const pointerRef = useRef({ x: 0, y: 0 })
  const smoothRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let mounted = true

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      sizeRef.current = { width: rect.width, height: rect.height, ratio }
      canvas.width = Math.max(1, Math.round(rect.width * ratio))
      canvas.height = Math.max(1, Math.round(rect.height * ratio))
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const render = (time: number) => {
      if (!mounted) return
      const { width, height } = sizeRef.current
      if (width && height) {
        const target = pointerRef.current
        const smooth = smoothRef.current
        smooth.x += (target.x - smooth.x) * (reducedMotion ? 0 : 0.055)
        smooth.y += (target.y - smooth.y) * (reducedMotion ? 0 : 0.055)
        const parallaxX = reducedMotion ? 0 : smooth.x
        const parallaxY = reducedMotion ? 0 : smooth.y
        const shiftX = -parallaxX * 22
        const shiftY = -parallaxY * 16
        const animationTime = reducedMotion ? 12000 : time

        context.clearRect(0, 0, width, height)
        drawNebula(context, width, height, animationTime, shiftX, shiftY)
        drawStars(context, width, height, animationTime, shiftX, shiftY)
        PLANETS.forEach((planet) => drawPlanet(context, planet, width, height, animationTime, shiftX, shiftY))
        drawHorizon(context, width, height, shiftX, shiftY)
        drawNodes(context, width, height, animationTime, reducedMotion, shiftX, shiftY)
      }
      if (!reducedMotion) frameRef.current = window.requestAnimationFrame(render)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()
    render(performance.now())

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches
      if (reducedMotion && frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current)
        frameRef.current = null
      }
      if (!reducedMotion && frameRef.current === null) frameRef.current = window.requestAnimationFrame(render)
    }
    motionQuery.addEventListener('change', onMotionChange)

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointerRef.current = {
        x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
        y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
      }
    }
    const onPointerLeave = () => {
      pointerRef.current = { x: 0, y: 0 }
    }
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerleave', onPointerLeave)

    return () => {
      mounted = false
      observer.disconnect()
      motionQuery.removeEventListener('change', onMotionChange)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerleave', onPointerLeave)
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current)
    }
  }, [])

  return (
    <div className="hero__canvas-wrap" role="img" aria-label={label}>
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </div>
  )
}
