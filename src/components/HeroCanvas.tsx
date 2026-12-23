import { useEffect, useRef } from 'react'

interface HeroCanvasProps {
  src: string
  label: string
}

interface CanvasSize {
  width: number
  height: number
  ratio: number
}

interface Particle {
  seedX: number
  seedY: number
  radius: number
  depth: number
  phase: number
  speed: number
}

interface Spark {
  angle: number
  distance: number
  speed: number
  radius: number
  phase: number
}

const ORBITS = [
  { width: 1.32, height: 0.3, tilt: -0.16, speed: 0.00024, phase: 0, color: '#67e8f9' },
  { width: 1.5, height: 0.52, tilt: 0.22, speed: -0.00017, phase: 2.2, color: '#5eead4' },
  { width: 1.66, height: 0.74, tilt: -0.36, speed: 0.00013, phase: 4.4, color: '#f0abfc' },
  { width: 1.48, height: 0.88, tilt: 0.1, speed: -0.00011, phase: 1.1, color: '#fde68a' },
]

const OBJECTS = [
  { label: 'POWER PLATFORM', shortLabel: 'PP', color: '#a78bfa', symbol: '◆' },
  { label: 'C# / .NET', shortLabel: '.NET', color: '#818cf8', symbol: '</>' },
  { label: 'AZURE AI', shortLabel: 'AI', color: '#2dd4bf', symbol: '✦' },
  { label: 'API INTEGRATION', shortLabel: 'API', color: '#67e8f9', symbol: '↔' },
]

const STAR_COUNT = 140
const SPARK_COUNT = 26

function createParticles(): Particle[] {
  return Array.from({ length: STAR_COUNT }, (_, i) => ({
    seedX: ((i * 79 + 31) % 197) / 197,
    seedY: ((i * 43 + 71) % 199) / 199,
    radius: 0.5 + ((i * 13) % 7) / 6,
    depth: 0.3 + ((i * 29) % 10) / 14,
    phase: (i * 0.61) % (Math.PI * 2),
    speed: 900 + ((i * 53) % 900),
  }))
}

function createSparks(): Spark[] {
  return Array.from({ length: SPARK_COUNT }, (_, i) => ({
    angle: (i * 0.97) % (Math.PI * 2),
    distance: 0.62 + ((i * 23) % 10) / 26,
    speed: 0.00028 + ((i * 37) % 10) / 26000,
    radius: 0.7 + ((i * 11) % 8) / 6,
    phase: (i * 1.3) % (Math.PI * 2),
  }))
}

function drawStars(ctx: CanvasRenderingContext2D, width: number, height: number, time: number, shiftX: number, shiftY: number, particles: Particle[]) {
  ctx.save()
  ctx.translate(shiftX, shiftY)
  for (let i = 0; i < particles.length; i += 1) {
    const particle = particles[i]
    const twinkle = (Math.sin(time / particle.speed + particle.phase) + 1) / 2
    const alpha = (0.08 + twinkle * 0.55) * (0.35 + particle.depth * 0.65)
    const size = particle.radius * (0.7 + twinkle * 0.5)
    ctx.fillStyle = `rgba(186, 230, 253, ${alpha.toFixed(3)})`
    ctx.beginPath()
    ctx.arc(particle.seedX * width, particle.seedY * height, size, 0, Math.PI * 2)
    ctx.fill()
    if (particle.radius > 1.4 && twinkle > 0.72) {
      ctx.strokeStyle = `rgba(186, 230, 253, ${(alpha * 0.5).toFixed(3)})`
      ctx.lineWidth = 1
      const ray = size * 3.2
      ctx.beginPath()
      ctx.moveTo(particle.seedX * width - ray, particle.seedY * height)
      ctx.lineTo(particle.seedX * width + ray, particle.seedY * height)
      ctx.moveTo(particle.seedX * width, particle.seedY * height - ray)
      ctx.lineTo(particle.seedX * width, particle.seedY * height + ray)
      ctx.stroke()
    }
  }
  ctx.restore()
}

function drawSparkles(ctx: CanvasRenderingContext2D, centerX: number, centerY: number, globeRadius: number, time: number, parallaxX: number, parallaxY: number, sparks: Spark[]) {
  ctx.save()
  ctx.translate(centerX + parallaxX * 14, centerY + parallaxY * 10)
  for (let i = 0; i < sparks.length; i += 1) {
    const spark = sparks[i]
    const angle = spark.angle + time * spark.speed
    const x = Math.cos(angle) * globeRadius * spark.distance
    const y = Math.sin(angle) * globeRadius * spark.distance * 0.96
    const twinkle = (Math.sin(time / 620 + spark.phase) + 1) / 2
    const alpha = 0.18 + twinkle * 0.7
    ctx.fillStyle = i % 3 === 0 ? `rgba(240, 171, 252, ${alpha.toFixed(3)})` : `rgba(186, 230, 253, ${alpha.toFixed(3)})`
    ctx.beginPath()
    ctx.arc(x, y, spark.radius * (0.6 + twinkle * 0.7), 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

function drawEarth(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  globeRadius: number,
  time: number,
  image: HTMLImageElement | null,
  parallaxX: number,
  parallaxY: number,
) {
  const x = centerX + parallaxX * 16
  const y = centerY + parallaxY * 12

  const glow = ctx.createRadialGradient(x, y, globeRadius * 0.72, x, y, globeRadius * 1.9)
  glow.addColorStop(0, 'rgba(56, 189, 248, 0.22)')
  glow.addColorStop(0.6, 'rgba(94, 234, 212, 0.07)')
  glow.addColorStop(1, 'rgba(56, 189, 248, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(x - globeRadius * 2, y - globeRadius * 2, globeRadius * 4, globeRadius * 4)

  ctx.save()
  ctx.beginPath()
  ctx.arc(x, y, globeRadius, 0, Math.PI * 2)
  ctx.clip()

  if (image?.complete && image.naturalWidth) {
    const textureHeight = globeRadius * 2
    const textureWidth = (image.naturalWidth / image.naturalHeight) * textureHeight
    const scroll = ((time * 0.014) % textureWidth + textureWidth) % textureWidth
    const columns = Math.min(120, Math.max(48, Math.round(globeRadius / 1.6)))
    const columnWidth = (globeRadius * 2) / columns
    for (let i = 0; i < columns; i += 1) {
      const targetX = x - globeRadius + i * columnWidth
      const normalized = (i + 0.5) / columns - 0.5
      const cosLon = Math.cos(normalized * Math.PI / 2)
      if (cosLon <= 0.02) continue
      const sourceX = ((scroll / textureWidth) * image.naturalWidth + (i / columns) * image.naturalWidth) % image.naturalWidth
      const sourceWidth = image.naturalWidth / columns
      const columnHeight = textureHeight * cosLon
      ctx.drawImage(
        image,
        sourceX,
        0,
        Math.max(1, sourceWidth),
        image.naturalHeight,
        targetX,
        y - columnHeight / 2,
        columnWidth + 0.8,
        columnHeight,
      )
    }
  } else {
    const fallback = ctx.createLinearGradient(x - globeRadius, y - globeRadius, x + globeRadius, y + globeRadius)
    fallback.addColorStop(0, '#0b3a5c')
    fallback.addColorStop(1, '#123a63')
    ctx.fillStyle = fallback
    ctx.fillRect(x - globeRadius, y - globeRadius, globeRadius * 2, globeRadius * 2)
  }

  const limb = ctx.createRadialGradient(x - globeRadius * 0.3, y - globeRadius * 0.35, globeRadius * 0.15, x, y, globeRadius * 1.02)
  limb.addColorStop(0, 'rgba(255, 255, 255, 0.14)')
  limb.addColorStop(0.55, 'rgba(255, 255, 255, 0)')
  limb.addColorStop(1, 'rgba(2, 10, 24, 0.55)')
  ctx.fillStyle = limb
  ctx.fillRect(x - globeRadius, y - globeRadius, globeRadius * 2, globeRadius * 2)

  const highlight = ctx.createRadialGradient(x + globeRadius * 0.32, y - globeRadius * 0.4, 0, x + globeRadius * 0.32, y - globeRadius * 0.4, globeRadius * 0.85)
  highlight.addColorStop(0, 'rgba(173, 232, 255, 0.22)')
  highlight.addColorStop(1, 'rgba(173, 232, 255, 0)')
  ctx.fillStyle = highlight
  ctx.fillRect(x - globeRadius, y - globeRadius, globeRadius * 2, globeRadius * 2)
  ctx.restore()

  ctx.strokeStyle = 'rgba(125, 211, 252, 0.35)'
  ctx.lineWidth = 1.2
  ctx.beginPath()
  ctx.arc(x, y, globeRadius + 1, 0, Math.PI * 2)
  ctx.stroke()
}

function drawConnection(ctx: CanvasRenderingContext2D, centerX: number, centerY: number, orbitWidth: number, orbitHeight: number, angle: number, color: string) {
  const pulseX = centerX + Math.cos(angle - 0.4) * orbitWidth
  const pulseY = centerY + Math.sin(angle - 0.4) * orbitHeight
  const trailX = centerX + Math.cos(angle - 0.62) * orbitWidth
  const trailY = centerY + Math.sin(angle - 0.62) * orbitHeight
  const gradient = ctx.createLinearGradient(trailX, trailY, pulseX, pulseY)
  gradient.addColorStop(0, `${color}00`)
  gradient.addColorStop(0.65, `${color}55`)
  gradient.addColorStop(1, `${color}dd`)
  ctx.strokeStyle = gradient
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(trailX, trailY)
  ctx.lineTo(pulseX, pulseY)
  ctx.stroke()
  ctx.fillStyle = color
  ctx.shadowBlur = 16
  ctx.shadowColor = color
  ctx.beginPath()
  ctx.arc(pulseX, pulseY, 3.5, 0, Math.PI * 2)
  ctx.fill()
  ctx.shadowBlur = 0
}

function drawObjectCard(ctx: CanvasRenderingContext2D, x: number, y: number, color: string, label: string, shortLabel: string, symbol: string, radius: number) {
  const cardWidth = Math.max(74, radius * 0.7)
  const cardHeight = Math.max(38, radius * 0.34)
  const iconRadius = Math.max(9, radius * 0.105)

  ctx.save()
  ctx.translate(x, y)
  ctx.shadowBlur = 22
  ctx.shadowColor = `${color}66`
  const fill = ctx.createLinearGradient(-cardWidth / 2, -cardHeight / 2, cardWidth / 2, cardHeight / 2)
  fill.addColorStop(0, 'rgba(14, 37, 59, 0.96)')
  fill.addColorStop(1, 'rgba(5, 17, 31, 0.9)')
  ctx.fillStyle = fill
  ctx.strokeStyle = `${color}cc`
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.roundRect(-cardWidth / 2, -cardHeight / 2, cardWidth, cardHeight, 7)
  ctx.fill()
  ctx.stroke()
  ctx.shadowBlur = 0

  ctx.fillStyle = `${color}22`
  ctx.beginPath()
  ctx.arc(-cardWidth / 2 + iconRadius + 8, 0, iconRadius, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = color
  ctx.stroke()
  ctx.fillStyle = color
  ctx.font = `${Math.max(10, radius * 0.11)}px IBM Plex Mono, monospace`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(symbol, -cardWidth / 2 + iconRadius + 8, 0)

  ctx.textAlign = 'left'
  ctx.font = `500 ${Math.max(8, radius * 0.075)}px IBM Plex Mono, monospace`
  ctx.fillText(shortLabel, -cardWidth / 2 + iconRadius * 2 + 18, -4)
  ctx.fillStyle = 'rgba(210, 233, 247, 0.58)'
  ctx.font = `${Math.max(6, radius * 0.047)}px IBM Plex Mono, monospace`
  ctx.fillText(label, -cardWidth / 2 + iconRadius * 2 + 18, 8)
  ctx.restore()
}

function drawOrbitingObjects(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  radius: number,
  time: number,
  reducedMotion: boolean,
  parallaxX: number,
  parallaxY: number,
) {
  const orbitCenterX = centerX + parallaxX * 24
  const orbitCenterY = centerY + parallaxY * 18

  ORBITS.forEach((orbit, orbitIndex) => {
    const object = OBJECTS[orbitIndex % OBJECTS.length]
    const orbitWidth = radius * orbit.width
    const orbitHeight = radius * orbit.height
    const angle = (reducedMotion ? 0.9 : time * orbit.speed) + orbit.phase

    ctx.save()
    ctx.translate(orbitCenterX, orbitCenterY)
    ctx.rotate(orbit.tilt)
    ctx.strokeStyle = `${orbit.color}66`
    ctx.lineWidth = 1
    ctx.setLineDash([3, 8])
    ctx.beginPath()
    ctx.ellipse(0, 0, orbitWidth, orbitHeight, 0, 0, Math.PI * 2)
    ctx.stroke()
    ctx.setLineDash([])
    ctx.restore()

    drawConnection(ctx, orbitCenterX, orbitCenterY, orbitWidth, orbitHeight, angle, orbit.color)
    const objectX = orbitCenterX + Math.cos(angle) * orbitWidth
    const objectY = orbitCenterY + Math.sin(angle) * orbitHeight
    drawObjectCard(ctx, objectX, objectY, object.color, object.label, object.shortLabel, object.symbol, radius)
  })
}

export default function HeroCanvas({ src, label }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const frameRef = useRef<number | null>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const sizeRef = useRef<CanvasSize>({ width: 0, height: 0, ratio: 1 })
  const pointerRef = useRef({ x: 0, y: 0 })
  const smoothRef = useRef({ x: 0, y: 0 })
  const particlesRef = useRef<Particle[]>(createParticles())
  const sparksRef = useRef<Spark[]>(createSparks())

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let mounted = true
    const image = new Image()
    imageRef.current = image
    image.src = src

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
        smooth.x += (target.x - smooth.x) * (reducedMotion ? 0 : 0.06)
        smooth.y += (target.y - smooth.y) * (reducedMotion ? 0 : 0.06)

        const parallaxX = reducedMotion ? 0 : smooth.x
        const parallaxY = reducedMotion ? 0 : smooth.y

        const shiftX = -parallaxX * 20
        const shiftY = -parallaxY * 14

        context.clearRect(0, 0, width, height)
        context.fillStyle = '#071321'
        context.fillRect(0, 0, width, height)
        drawStars(context, width, height, time, shiftX, shiftY, particlesRef.current)

        const globeRadius = Math.min(width, height) * 0.21
        const centerX = width * 0.68
        const centerY = height * 0.48

        drawEarth(context, centerX, centerY, globeRadius, reducedMotion ? 9000 : time, imageRef.current, parallaxX, parallaxY)
        drawSparkles(context, centerX, centerY, globeRadius, time, parallaxX, parallaxY, sparksRef.current)
        drawOrbitingObjects(context, centerX, centerY, globeRadius, time, reducedMotion, parallaxX, parallaxY)
      }
      if (!reducedMotion) frameRef.current = window.requestAnimationFrame(render)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()
    const onLoad = () => render(performance.now())
    image.addEventListener('load', onLoad)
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
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      pointerRef.current = { x: x * 2, y: y * 2 }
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
      image.removeEventListener('load', onLoad)
    }
  }, [src])

  return (
    <div className="hero__canvas-wrap" role="img" aria-label={label}>
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </div>
  )
}
