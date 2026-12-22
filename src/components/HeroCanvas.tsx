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

function drawFallback(ctx: CanvasRenderingContext2D, width: number, height: number, time: number) {
  const centerX = width * 0.58
  const centerY = height * 0.52
  const radius = Math.min(width, height) * 0.24
  const pulse = 1 + Math.sin(time / 1800) * 0.018

  ctx.fillStyle = '#07162a'
  ctx.fillRect(0, 0, width, height)
  const glow = ctx.createRadialGradient(centerX, centerY, radius * 0.5, centerX, centerY, radius * 2.5)
  glow.addColorStop(0, 'rgba(56, 189, 248, 0.2)')
  glow.addColorStop(1, 'rgba(56, 189, 248, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, width, height)

  ctx.save()
  ctx.translate(centerX, centerY)
  ctx.scale(pulse, pulse)
  const globe = ctx.createRadialGradient(-radius * 0.35, -radius * 0.35, radius * 0.05, 0, 0, radius)
  globe.addColorStop(0, '#dff8ff')
  globe.addColorStop(0.25, '#38bdf8')
  globe.addColorStop(0.72, '#0b5d88')
  globe.addColorStop(1, '#061b31')
  ctx.fillStyle = globe
  ctx.beginPath()
  ctx.arc(0, 0, radius, 0, Math.PI * 2)
  ctx.fill()
  ctx.clip()
  ctx.strokeStyle = 'rgba(167, 225, 255, 0.2)'
  ctx.lineWidth = 1
  for (let offset = -radius; offset <= radius; offset += radius * 0.35) {
    ctx.beginPath()
    ctx.moveTo(-radius, offset)
    ctx.bezierCurveTo(-radius * 0.35, offset * 0.7, radius * 0.35, offset * 0.7, radius, offset)
    ctx.stroke()
  }
  ctx.restore()

  const objects = [
    { x: 0.18, y: 0.26, color: '#a78bfa', symbol: '◇' },
    { x: 0.82, y: 0.25, color: '#2dd4bf', symbol: '∷' },
    { x: 0.8, y: 0.72, color: '#67e8f9', symbol: '</>' },
    { x: 0.27, y: 0.76, color: '#38bdf8', symbol: '⌁' },
    { x: 0.52, y: 0.87, color: '#facc6b', symbol: '▤' },
  ]
  ctx.font = `${Math.max(14, width * 0.025)}px IBM Plex Mono, monospace`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  objects.forEach((object, index) => {
    const drift = Math.sin(time / 1700 + index * 1.4) * 4
    const x = width * object.x
    const y = height * object.y + drift
    ctx.strokeStyle = object.color
    ctx.globalAlpha = 0.72
    ctx.strokeRect(x - 22, y - 18, 44, 36)
    ctx.fillStyle = object.color
    ctx.fillText(object.symbol, x, y)
  })
  ctx.globalAlpha = 1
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

    const drawImageCover = (time: number) => {
      const { width, height } = sizeRef.current
      const source = imageRef.current
      if (!width || !height) return
      context.clearRect(0, 0, width, height)
      if (!source?.complete || !source.naturalWidth) {
        drawFallback(context, width, height, time)
        return
      }
      const scale = Math.max(width / source.naturalWidth, height / source.naturalHeight)
      const imageWidth = source.naturalWidth * scale
      const imageHeight = source.naturalHeight * scale
      const movement = reducedMotion ? 0 : Math.sin(time / 4200) * 0.012
      const x = (width - imageWidth) / 2 + width * movement
      const y = (height - imageHeight) / 2 + height * movement * 0.5
      context.drawImage(source, x, y, imageWidth, imageHeight)
      context.fillStyle = 'rgba(4, 17, 32, 0.08)'
      context.fillRect(0, 0, width, height)
      context.strokeStyle = 'rgba(103, 232, 249, 0.28)'
      context.lineWidth = 1
      context.beginPath()
      context.ellipse(width * 0.62, height * 0.53, width * 0.33, height * 0.12, -0.15, 0, Math.PI * 2)
      context.stroke()
    }

    const render = (time: number) => {
      if (!mounted) return
      drawImageCover(time)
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
      if (reducedMotion && frameRef.current !== null) window.cancelAnimationFrame(frameRef.current)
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
