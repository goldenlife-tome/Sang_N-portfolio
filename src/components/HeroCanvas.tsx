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

const ORBITS = [
  { width: 1.25, height: 0.26, tilt: -0.18, speed: 0.00022, phase: 0, color: '#38bdf8' },
  { width: 1.42, height: 0.43, tilt: 0.28, speed: -0.00016, phase: 2.2, color: '#2dd4bf' },
  { width: 1.55, height: 0.62, tilt: -0.4, speed: 0.00012, phase: 4.4, color: '#a78bfa' },
  { width: 1.38, height: 0.78, tilt: 0.12, speed: -0.0001, phase: 1.1, color: '#facc6b' },
]

const OBJECTS = [
  { label: 'POWER PLATFORM', shortLabel: 'PP', color: '#a78bfa', symbol: '◆' },
  { label: 'C# / .NET', shortLabel: '.NET', color: '#818cf8', symbol: '</>' },
  { label: 'AZURE AI', shortLabel: 'AI', color: '#2dd4bf', symbol: '✦' },
  { label: 'API INTEGRATION', shortLabel: 'API', color: '#67e8f9', symbol: '↔' },
]

function drawBackground(ctx: CanvasRenderingContext2D, width: number, height: number, time: number, image: HTMLImageElement | null) {
  ctx.fillStyle = '#071321'
  ctx.fillRect(0, 0, width, height)

  if (image?.complete && image.naturalWidth) {
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight)
    const imageWidth = image.naturalWidth * scale
    const imageHeight = image.naturalHeight * scale
    const cameraScale = 1.015 + Math.sin(time / 4200) * 0.008
    const driftX = Math.sin(time / 4700) * width * 0.008
    const driftY = Math.cos(time / 5200) * height * 0.006

    ctx.save()
    ctx.translate(width / 2 + driftX, height / 2 + driftY)
    ctx.scale(cameraScale, cameraScale)
    ctx.globalAlpha = 0.98
    ctx.drawImage(image, -imageWidth / 2, -imageHeight / 2, imageWidth, imageHeight)
    ctx.restore()
  }

  const shade = ctx.createLinearGradient(0, 0, width, height)
  shade.addColorStop(0, 'rgba(3, 14, 28, 0.48)')
  shade.addColorStop(0.46, 'rgba(3, 14, 28, 0.08)')
  shade.addColorStop(1, 'rgba(3, 14, 28, 0.38)')
  ctx.fillStyle = shade
  ctx.fillRect(0, 0, width, height)

  const atmosphere = ctx.createRadialGradient(width * 0.67, height * 0.48, 0, width * 0.67, height * 0.48, width * 0.45)
  atmosphere.addColorStop(0, 'rgba(56, 189, 248, 0.16)')
  atmosphere.addColorStop(0.55, 'rgba(45, 212, 191, 0.04)')
  atmosphere.addColorStop(1, 'rgba(56, 189, 248, 0)')
  ctx.fillStyle = atmosphere
  ctx.fillRect(0, 0, width, height)

  for (let i = 0; i < 48; i += 1) {
    const x = ((i * 79) % 101) / 100 * width
    const y = ((i * 43 + 13) % 97) / 100 * height
    const alpha = 0.12 + ((Math.sin(time / 1400 + i) + 1) / 2) * 0.2
    ctx.fillStyle = `rgba(173, 224, 255, ${alpha})`
    ctx.fillRect(x, y, i % 7 === 0 ? 1.5 : 1, i % 7 === 0 ? 1.5 : 1)
  }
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

function drawOrbitingObjects(ctx: CanvasRenderingContext2D, centerX: number, centerY: number, radius: number, time: number, reducedMotion: boolean) {
  ORBITS.forEach((orbit, orbitIndex) => {
    const object = OBJECTS[orbitIndex % OBJECTS.length]
    const orbitWidth = radius * orbit.width
    const orbitHeight = radius * orbit.height
    const angle = (reducedMotion ? 0.9 : time * orbit.speed) + orbit.phase

    ctx.save()
    ctx.translate(centerX, centerY)
    ctx.rotate(orbit.tilt)
    ctx.strokeStyle = `${orbit.color}66`
    ctx.lineWidth = 1
    ctx.setLineDash([3, 8])
    ctx.beginPath()
    ctx.ellipse(0, 0, orbitWidth, orbitHeight, 0, 0, Math.PI * 2)
    ctx.stroke()
    ctx.setLineDash([])
    ctx.restore()

    drawConnection(ctx, centerX, centerY, orbitWidth, orbitHeight, angle, orbit.color)
    const objectX = centerX + Math.cos(angle) * orbitWidth
    const objectY = centerY + Math.sin(angle) * orbitHeight
    drawObjectCard(ctx, objectX, objectY, object.color, object.label, object.shortLabel, object.symbol, radius)
  })
}

export default function HeroCanvas({ src, label }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const frameRef = useRef<number | null>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const sizeRef = useRef<CanvasSize>({ width: 0, height: 0, ratio: 1 })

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
        context.clearRect(0, 0, width, height)
        drawBackground(context, width, height, time, imageRef.current)
        const radius = Math.min(width, height) * 0.22
        const centerX = width * 0.67
        const centerY = height * 0.49
        drawOrbitingObjects(context, centerX, centerY, radius, time, reducedMotion)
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

    return () => {
      mounted = false
      observer.disconnect()
      motionQuery.removeEventListener('change', onMotionChange)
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
