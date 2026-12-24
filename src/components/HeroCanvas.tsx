import { useEffect, useRef } from 'react'

interface HeroCanvasProps {
  label: string
}

interface CanvasSize {
  width: number
  height: number
  ratio: number
}

interface ArchitectureNode {
  id: string
  label: string
  shortLabel: string
  x: number
  y: number
  color: string
  radius: number
}

interface ArchitectureEdge {
  from: string
  to: string
  color: string
}

const NODES: ArchitectureNode[] = [
  { id: 'power', label: 'POWER PLATFORM', shortLabel: 'PP', x: 0.18, y: 0.36, color: '#a78bfa', radius: 18 },
  { id: 'net', label: 'C# / .NET', shortLabel: '.NET', x: 0.18, y: 0.68, color: '#818cf8', radius: 18 },
  { id: 'cloud', label: 'CLOUD', shortLabel: 'AZ', x: 0.48, y: 0.2, color: '#38bdf8', radius: 15 },
  { id: 'core', label: 'ARCHITECTURE CORE', shortLabel: 'CORE', x: 0.52, y: 0.51, color: '#67e8f9', radius: 26 },
  { id: 'ai', label: 'INTELLIGENT AI', shortLabel: 'AI', x: 0.82, y: 0.28, color: '#2dd4bf', radius: 18 },
  { id: 'api', label: 'ENTERPRISE API', shortLabel: 'API', x: 0.84, y: 0.62, color: '#facc6b', radius: 18 },
  { id: 'data', label: 'DATA SYSTEMS', shortLabel: 'DATA', x: 0.52, y: 0.83, color: '#4ade80', radius: 16 },
]

const EDGES: ArchitectureEdge[] = [
  { from: 'power', to: 'core', color: '#a78bfa' },
  { from: 'net', to: 'core', color: '#818cf8' },
  { from: 'cloud', to: 'core', color: '#38bdf8' },
  { from: 'core', to: 'ai', color: '#2dd4bf' },
  { from: 'core', to: 'api', color: '#facc6b' },
  { from: 'core', to: 'data', color: '#4ade80' },
  { from: 'power', to: 'cloud', color: '#38bdf8' },
  { from: 'net', to: 'data', color: '#4ade80' },
  { from: 'ai', to: 'api', color: '#67e8f9' },
]

function drawGraph(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  pointerX: number,
  pointerY: number,
  reducedMotion: boolean,
) {
  context.clearRect(0, 0, width, height)
  context.fillStyle = '#0b1626'
  context.fillRect(0, 0, width, height)

  const glow = context.createRadialGradient(width * 0.52, height * 0.5, 0, width * 0.52, height * 0.5, width * 0.68)
  glow.addColorStop(0, 'rgba(56, 189, 248, 0.13)')
  glow.addColorStop(0.46, 'rgba(30, 64, 175, 0.07)')
  glow.addColorStop(1, 'rgba(11, 22, 38, 0)')
  context.fillStyle = glow
  context.fillRect(0, 0, width, height)

  context.save()
  context.globalAlpha = 0.16
  context.strokeStyle = '#5b7fa5'
  context.lineWidth = 1
  const grid = Math.max(32, Math.round(Math.min(width, height) / 8))
  for (let x = 0; x < width; x += grid) {
    context.beginPath()
    context.moveTo(x, 0)
    context.lineTo(x, height)
    context.stroke()
  }
  for (let y = 0; y < height; y += grid) {
    context.beginPath()
    context.moveTo(0, y)
    context.lineTo(width, y)
    context.stroke()
  }
  context.restore()

  const nodeMap = new Map(NODES.map((node) => [node.id, node]))
  const hovered = NODES.reduce<number | null>((closest, node, index) => {
    const nodeX = node.x * width
    const nodeY = node.y * height
    const distance = Math.hypot(pointerX - nodeX, pointerY - nodeY)
    if (distance > 90) return closest
    if (closest === null) return index
    const closestNode = NODES[closest]
    const closestDistance = Math.hypot(pointerX - closestNode.x * width, pointerY - closestNode.y * height)
    return distance < closestDistance ? index : closest
  }, null)
  const hoveredId = hovered === null ? null : NODES[hovered].id

  EDGES.forEach((edge, index) => {
    const from = nodeMap.get(edge.from)
    const to = nodeMap.get(edge.to)
    if (!from || !to) return
    const fromX = from.x * width
    const fromY = from.y * height
    const toX = to.x * width
    const toY = to.y * height
    const active = hoveredId === edge.from || hoveredId === edge.to
    const opacity = hoveredId === null ? 0.42 : active ? 0.92 : 0.12

    context.save()
    context.strokeStyle = edge.color
    context.globalAlpha = opacity
    context.lineWidth = active ? 2 : 1
    context.setLineDash(active ? [] : [3, 7])
    context.beginPath()
    context.moveTo(fromX, fromY)
    context.lineTo(toX, toY)
    context.stroke()
    context.restore()

    if (hoveredId === null || active) {
      const progress = reducedMotion ? 0.42 : (time * 0.00008 + index * 0.17) % 1
      const pulseX = fromX + (toX - fromX) * progress
      const pulseY = fromY + (toY - fromY) * progress
      context.save()
      context.globalAlpha = active ? 0.95 : 0.55
      context.shadowBlur = 14
      context.shadowColor = edge.color
      context.fillStyle = edge.color
      context.beginPath()
      context.arc(pulseX, pulseY, active ? 3 : 2, 0, Math.PI * 2)
      context.fill()
      context.restore()
    }
  })

  NODES.forEach((node, index) => {
    const driftX = reducedMotion ? 0 : Math.sin(time * 0.00045 + index * 1.4) * 3
    const driftY = reducedMotion ? 0 : Math.cos(time * 0.00038 + index * 0.9) * 3
    const x = node.x * width + driftX
    const y = node.y * height + driftY
    const active = hoveredId === null || hoveredId === node.id
    const pulse = reducedMotion ? 1 : 0.92 + (Math.sin(time * 0.001 + index) + 1) * 0.04

    context.save()
    context.globalAlpha = active ? 1 : 0.28
    context.shadowBlur = node.id === 'core' ? 28 : 18
    context.shadowColor = node.color
    const halo = context.createRadialGradient(x, y, 0, x, y, node.radius * 2.6)
    halo.addColorStop(0, `${node.color}aa`)
    halo.addColorStop(0.35, `${node.color}28`)
    halo.addColorStop(1, `${node.color}00`)
    context.fillStyle = halo
    context.beginPath()
    context.arc(x, y, node.radius * 2.6, 0, Math.PI * 2)
    context.fill()
    context.shadowBlur = 0

    context.fillStyle = '#0b1626'
    context.strokeStyle = node.color
    context.lineWidth = node.id === 'core' ? 2 : 1.4
    context.beginPath()
    context.arc(x, y, node.radius * pulse, 0, Math.PI * 2)
    context.fill()
    context.stroke()

    context.fillStyle = node.color
    context.font = `600 ${node.id === 'core' ? 10 : 9}px IBM Plex Mono, monospace`
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillText(node.shortLabel, x, y)

    context.fillStyle = 'rgba(219, 234, 254, 0.74)'
    context.font = '500 9px IBM Plex Mono, monospace'
    context.textBaseline = 'top'
    context.fillText(node.label, x, y + node.radius + 10)
    context.restore()
  })

  context.fillStyle = 'rgba(186, 230, 253, 0.58)'
  context.font = '500 10px IBM Plex Mono, monospace'
  context.textAlign = 'left'
  context.fillText('LIVE SYSTEM MAP', 24, 26)
  context.textAlign = 'right'
  context.fillText('POINTER-RESPONSIVE / 07 NODES', width - 24, 26)
}

export default function HeroCanvas({ label }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const frameRef = useRef<number | null>(null)
  const sizeRef = useRef<CanvasSize>({ width: 0, height: 0, ratio: 1 })
  const pointerRef = useRef({ x: 0, y: 0 })
  const reducedMotionRef = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    let mounted = true
    let visible = !document.hidden
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      sizeRef.current = { width: rect.width, height: rect.height, ratio }
      canvas.width = Math.max(1, Math.round(rect.width * ratio))
      canvas.height = Math.max(1, Math.round(rect.height * ratio))
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      render(performance.now())
    }

    const render = (time: number) => {
      if (!mounted) return
      const { width, height } = sizeRef.current
      if (width && height) {
        drawGraph(context, width, height, reducedMotionRef.current ? 0 : time, pointerRef.current.x, pointerRef.current.y, reducedMotionRef.current)
      }
      if (!reducedMotionRef.current && visible) frameRef.current = window.requestAnimationFrame(render)
    }

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointerRef.current = { x: event.clientX - rect.left, y: event.clientY - rect.top }
      if (reducedMotionRef.current) render(performance.now())
    }
    const onPointerLeave = () => {
      pointerRef.current = { x: -1000, y: -1000 }
      if (reducedMotionRef.current) render(performance.now())
    }
    const onVisibilityChange = () => {
      visible = !document.hidden
      if (visible && !reducedMotionRef.current && frameRef.current === null) frameRef.current = window.requestAnimationFrame(render)
      if (!visible && frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current)
        frameRef.current = null
      }
    }
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches
      if (event.matches && frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current)
        frameRef.current = null
      }
      render(performance.now())
      if (!event.matches && visible && frameRef.current === null) frameRef.current = window.requestAnimationFrame(render)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerleave', onPointerLeave)
    document.addEventListener('visibilitychange', onVisibilityChange)
    motionQuery.addEventListener('change', onMotionChange)
    if (!reducedMotionRef.current) frameRef.current = window.requestAnimationFrame(render)

    return () => {
      mounted = false
      observer.disconnect()
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      motionQuery.removeEventListener('change', onMotionChange)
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
