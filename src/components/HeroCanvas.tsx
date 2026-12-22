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

interface LandPoint {
  longitude: number
  latitude: number
}

const LAND_MASSES: LandPoint[][] = [
  [
    { longitude: -2.7, latitude: 0.48 },
    { longitude: -2.35, latitude: 0.68 },
    { longitude: -1.92, latitude: 0.55 },
    { longitude: -1.7, latitude: 0.22 },
    { longitude: -1.98, latitude: -0.02 },
    { longitude: -2.42, latitude: 0.04 },
    { longitude: -2.75, latitude: 0.26 },
  ],
  [
    { longitude: -1.25, latitude: 0.42 },
    { longitude: -0.78, latitude: 0.28 },
    { longitude: -0.64, latitude: -0.08 },
    { longitude: -0.86, latitude: -0.42 },
    { longitude: -1.12, latitude: -0.58 },
    { longitude: -1.42, latitude: -0.2 },
  ],
  [
    { longitude: 0.1, latitude: 0.62 },
    { longitude: 0.58, latitude: 0.72 },
    { longitude: 1.08, latitude: 0.5 },
    { longitude: 1.42, latitude: 0.25 },
    { longitude: 1.14, latitude: 0.02 },
    { longitude: 0.6, latitude: 0.1 },
    { longitude: 0.32, latitude: 0.36 },
  ],
  [
    { longitude: 1.5, latitude: -0.04 },
    { longitude: 1.88, latitude: -0.2 },
    { longitude: 1.72, latitude: -0.58 },
    { longitude: 1.34, latitude: -0.72 },
    { longitude: 1.12, latitude: -0.42 },
  ],
]

const ORBITS = [
  { width: 1.45, height: 0.38, tilt: -0.18, speed: 0.00022, phase: 0, color: '#38bdf8' },
  { width: 1.3, height: 0.55, tilt: 0.3, speed: -0.00016, phase: 2.2, color: '#2dd4bf' },
  { width: 1.58, height: 0.7, tilt: -0.42, speed: 0.00012, phase: 4.4, color: '#a78bfa' },
]

const OBJECTS = [
  { label: 'PP', color: '#a78bfa' },
  { label: '.NET', color: '#818cf8' },
  { label: 'AI', color: '#2dd4bf' },
  { label: 'API', color: '#67e8f9' },
  { label: 'DATA', color: '#facc6b' },
]

function projectPoint(point: LandPoint, rotation: number, centerX: number, centerY: number, radius: number) {
  const longitude = point.longitude + rotation
  const depth = Math.cos(longitude)
  return {
    x: centerX + Math.sin(longitude) * Math.cos(point.latitude) * radius,
    y: centerY - Math.sin(point.latitude) * radius,
    depth,
  }
}

function drawStars(ctx: CanvasRenderingContext2D, width: number, height: number, time: number) {
  for (let i = 0; i < 80; i += 1) {
    const x = ((i * 79) % 101) / 100 * width
    const y = ((i * 43 + 13) % 97) / 100 * height
    const alpha = 0.16 + ((Math.sin(time / 1400 + i) + 1) / 2) * 0.24
    ctx.fillStyle = `rgba(173, 224, 255, ${alpha})`
    ctx.fillRect(x, y, i % 7 === 0 ? 1.5 : 1, i % 7 === 0 ? 1.5 : 1)
  }
}

function drawBackground(ctx: CanvasRenderingContext2D, width: number, height: number, time: number, image: HTMLImageElement | null) {
  ctx.fillStyle = '#071321'
  ctx.fillRect(0, 0, width, height)
  if (image?.complete && image.naturalWidth) {
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight)
    const imageWidth = image.naturalWidth * scale
    const imageHeight = image.naturalHeight * scale
    ctx.globalAlpha = 0.16
    ctx.drawImage(image, (width - imageWidth) / 2, (height - imageHeight) / 2, imageWidth, imageHeight)
    ctx.globalAlpha = 1
    ctx.fillStyle = 'rgba(4, 17, 32, 0.7)'
    ctx.fillRect(0, 0, width, height)
  }
  const glow = ctx.createRadialGradient(width * 0.58, height * 0.5, 0, width * 0.58, height * 0.5, width * 0.7)
  glow.addColorStop(0, 'rgba(22, 121, 169, 0.18)')
  glow.addColorStop(0.55, 'rgba(16, 66, 105, 0.06)')
  glow.addColorStop(1, 'rgba(4, 17, 32, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, width, height)
  drawStars(ctx, width, height, time)
}

function drawGlobe(ctx: CanvasRenderingContext2D, centerX: number, centerY: number, radius: number, rotation: number) {
  const atmosphere = ctx.createRadialGradient(centerX - radius * 0.35, centerY - radius * 0.4, radius * 0.15, centerX, centerY, radius * 1.35)
  atmosphere.addColorStop(0, 'rgba(157, 238, 255, 0.42)')
  atmosphere.addColorStop(0.38, 'rgba(56, 189, 248, 0.2)')
  atmosphere.addColorStop(0.72, 'rgba(30, 107, 158, 0.11)')
  atmosphere.addColorStop(1, 'rgba(56, 189, 248, 0)')
  ctx.fillStyle = atmosphere
  ctx.beginPath()
  ctx.arc(centerX, centerY, radius * 1.35, 0, Math.PI * 2)
  ctx.fill()

  const sphere = ctx.createRadialGradient(centerX - radius * 0.36, centerY - radius * 0.4, radius * 0.04, centerX + radius * 0.28, centerY + radius * 0.32, radius * 1.15)
  sphere.addColorStop(0, '#76ddfa')
  sphere.addColorStop(0.24, '#1979a8')
  sphere.addColorStop(0.68, '#0a3454')
  sphere.addColorStop(1, '#041222')
  ctx.fillStyle = sphere
  ctx.beginPath()
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
  ctx.fill()

  ctx.save()
  ctx.beginPath()
  ctx.arc(centerX, centerY, radius - 1, 0, Math.PI * 2)
  ctx.clip()

  ctx.strokeStyle = 'rgba(157, 238, 255, 0.22)'
  ctx.lineWidth = 1
  for (let latitude = -0.8; latitude <= 0.8; latitude += 0.4) {
    const latHeight = Math.cos(latitude) * radius * 0.96
    ctx.beginPath()
    ctx.ellipse(centerX, centerY - Math.sin(latitude) * radius, latHeight, radius * 0.18, 0, 0, Math.PI * 2)
    ctx.stroke()
  }
  for (let longitude = 0; longitude < Math.PI; longitude += Math.PI / 4) {
    const width = Math.abs(Math.cos(longitude + rotation)) * radius
    ctx.beginPath()
    ctx.ellipse(centerX, centerY, width, radius, 0, 0, Math.PI * 2)
    ctx.stroke()
  }

  LAND_MASSES.forEach((land, index) => {
    const points = land.map((point) => projectPoint(point, rotation, centerX, centerY, radius))
    const averageDepth = points.reduce((sum, point) => sum + point.depth, 0) / points.length
    if (averageDepth < -0.18) return
    ctx.globalAlpha = 0.38 + averageDepth * 0.22
    ctx.fillStyle = index % 2 === 0 ? '#2dd4bf' : '#67e8f9'
    ctx.beginPath()
    points.forEach((point, pointIndex) => {
      if (pointIndex === 0) ctx.moveTo(point.x, point.y)
      else ctx.lineTo(point.x, point.y)
    })
    ctx.closePath()
    ctx.fill()
  })
  ctx.globalAlpha = 1
  ctx.restore()

  ctx.strokeStyle = 'rgba(139, 232, 255, 0.78)'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.arc(centerX, centerY, radius, -2.35, -0.55)
  ctx.stroke()
}

function drawOrbitingObjects(ctx: CanvasRenderingContext2D, centerX: number, centerY: number, radius: number, time: number) {
  ORBITS.forEach((orbit, orbitIndex) => {
    const object = OBJECTS[orbitIndex % OBJECTS.length]
    const orbitWidth = radius * orbit.width
    const orbitHeight = radius * orbit.height
    ctx.save()
    ctx.translate(centerX, centerY)
    ctx.rotate(orbit.tilt)
    ctx.strokeStyle = `${orbit.color}55`
    ctx.lineWidth = 1
    ctx.setLineDash([4, 7])
    ctx.beginPath()
    ctx.ellipse(0, 0, orbitWidth, orbitHeight, 0, 0, Math.PI * 2)
    ctx.stroke()
    ctx.setLineDash([])

    const angle = time * orbit.speed + orbit.phase
    const x = Math.cos(angle) * orbitWidth
    const y = Math.sin(angle) * orbitHeight
    ctx.shadowBlur = 18
    ctx.shadowColor = object.color
    ctx.fillStyle = object.color
    ctx.beginPath()
    ctx.arc(x, y, Math.max(4, radius * 0.045), 0, Math.PI * 2)
    ctx.fill()
    ctx.shadowBlur = 0
    ctx.restore()

    ctx.save()
    ctx.translate(centerX, centerY)
    ctx.rotate(orbit.tilt)
    ctx.translate(x, y)
    ctx.rotate(-orbit.tilt)
    ctx.fillStyle = 'rgba(8, 19, 33, 0.92)'
    ctx.strokeStyle = object.color
    ctx.lineWidth = 1
    const boxWidth = Math.max(42, radius * 0.42)
    const boxHeight = Math.max(20, radius * 0.18)
    ctx.beginPath()
    ctx.roundRect(-boxWidth / 2, -boxHeight / 2, boxWidth, boxHeight, 5)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = object.color
    ctx.font = `${Math.max(9, radius * 0.1)}px IBM Plex Mono, monospace`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(object.label, 0, 0)
    ctx.restore()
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
        const radius = Math.min(width, height) * 0.28
        const centerX = width * 0.56
        const centerY = height * 0.52
        const rotation = reducedMotion ? 0.35 : time * 0.00012
        drawGlobe(context, centerX, centerY, radius, rotation)
        drawOrbitingObjects(context, centerX, centerY, radius, reducedMotion ? 0 : time)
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
