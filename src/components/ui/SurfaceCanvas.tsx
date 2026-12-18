import { useEffect, useRef, useState } from 'react'

/**
 * Continuous left-to-right 3D mathematical wireframe surface configuration.
 * Both the meridian grid lines (+72 design units per cycle = 4 rib intervals on desktop, 3 on mobile)
 * and the 3D sinusoidal surface waves (dx/dt > 0) travel continuously from left to right and wrap
 * with exact periodic continuity at phase = 2π.
 */
export const SURFACE_CONFIG = {
  designWidth: 960,
  designHeight: 540,
  xStart: -126,
  xEnd: 1098,
  gridAdvectPerCycle: 72,
  cycleSeconds: 9.0,
  reducedCycleSeconds: 12.0,
  reducedAmplitudeScale: 0.82,
  fixedAmp1: 16,
  travelAmp1: 22,
  fixedAmp2: 11,
  travelAmp2: 16,
  ink: '#287f64',
  strokeOpacity: 0.59,
  paper: '#fafbf8',
} as const

const cfg = SURFACE_CONFIG
const motionQuery = '(prefers-reduced-motion: reduce)'
const LIGHT_STROKE_RGBA = 'rgba(40, 127, 100, 0.59)'
const DARK_STROKE_RGBA = 'rgba(110, 212, 174, 0.34)'
// 12.5ms avoids accidental skips on 60Hz panels with ±2ms VSync jitter while pacing 120Hz/144Hz displays to 60–72fps.
const MIN_FRAME_MS = 12.5

function getActiveStrokeColor(): string {
  return document.documentElement.dataset.theme === 'dark'
    ? DARK_STROKE_RGBA
    : LIGHT_STROKE_RGBA
}

interface MeshBuffers {
  rows: number
  columns: number
  dx: number
  rowScaleX: Float32Array
  rowOffsetX: Float32Array
  rowSin3T: Float32Array
  rowCos3T: Float32Array
  rowBaseY: Float32Array
  rowH1: Float32Array
  rowH2: Float32Array
  rowH3: Float32Array
  rowH4: Float32Array
  rowSin51T: Float32Array
  rowCos51T: Float32Array
  rowSin42T: Float32Array
  rowCos42T: Float32Array
  colDx480: Float32Array
  colSin140: Float32Array
  colCos140: Float32Array
  colG1: Float32Array
  colG2: Float32Array
  colG3: Float32Array
  colG4: Float32Array
  colW1Sin: Float32Array
  colW1Cos: Float32Array
  colW2Cos: Float32Array
  colW2Sin: Float32Array
  outX: Float32Array
  outY: Float32Array
}

function createMeshBuffers(compact: boolean): MeshBuffers {
  const rows = compact ? 47 : 69
  const dx = compact ? 12 : 9
  const columns = (cfg.xEnd - cfg.xStart) / dx + 1
  const total = rows * columns

  const rowScaleX = new Float32Array(rows)
  const rowOffsetX = new Float32Array(rows)
  const rowSin3T = new Float32Array(rows)
  const rowCos3T = new Float32Array(rows)
  const rowBaseY = new Float32Array(rows)
  const rowH1 = new Float32Array(rows)
  const rowH2 = new Float32Array(rows)
  const rowH3 = new Float32Array(rows)
  const rowH4 = new Float32Array(rows)
  const rowSin51T = new Float32Array(rows)
  const rowCos51T = new Float32Array(rows)
  const rowSin42T = new Float32Array(rows)
  const rowCos42T = new Float32Array(rows)

  for (let r = 0; r < rows; r++) {
    const t = r / (rows - 1)
    rowScaleX[r] = 0.9 + t * 0.27
    rowOffsetX[r] = 480 - t * 106
    rowSin3T[r] = 26 * Math.sin(3 * t)
    rowCos3T[r] = 26 * Math.cos(3 * t)
    rowBaseY[r] = 372 + 266 * t
    rowH1[r] = 196 * Math.exp(-(((t - 0.32) / 0.28) ** 2))
    rowH2[r] = 238 * Math.exp(-(((t - 0.28) / 0.29) ** 2))
    rowH3[r] = 68 * Math.exp(-(((t - 0.75) / 0.2) ** 2))
    rowH4[r] = 100 * Math.exp(-(((t - 0.92) / 0.31) ** 2))
    rowSin51T[r] = Math.sin(5.1 * t)
    rowCos51T[r] = Math.cos(5.1 * t)
    rowSin42T[r] = Math.sin(4.2 * t)
    rowCos42T[r] = Math.cos(4.2 * t)
  }

  return {
    rows,
    columns,
    dx,
    rowScaleX,
    rowOffsetX,
    rowSin3T,
    rowCos3T,
    rowBaseY,
    rowH1,
    rowH2,
    rowH3,
    rowH4,
    rowSin51T,
    rowCos51T,
    rowSin42T,
    rowCos42T,
    colDx480: new Float32Array(columns),
    colSin140: new Float32Array(columns),
    colCos140: new Float32Array(columns),
    colG1: new Float32Array(columns),
    colG2: new Float32Array(columns),
    colG3: new Float32Array(columns),
    colG4: new Float32Array(columns),
    colW1Sin: new Float32Array(columns),
    colW1Cos: new Float32Array(columns),
    colW2Cos: new Float32Array(columns),
    colW2Sin: new Float32Array(columns),
    outX: new Float32Array(total),
    outY: new Float32Array(total),
  }
}

function evaluateSurface(mesh: MeshBuffers, phase: number, ampScale: number) {
  const {
    rows,
    columns,
    dx,
    rowScaleX,
    rowOffsetX,
    rowSin3T,
    rowCos3T,
    rowBaseY,
    rowH1,
    rowH2,
    rowH3,
    rowH4,
    rowSin51T,
    rowCos51T,
    rowSin42T,
    rowCos42T,
    colDx480,
    colSin140,
    colCos140,
    colG1,
    colG2,
    colG3,
    colG4,
    colW1Sin,
    colW1Cos,
    colW2Cos,
    colW2Sin,
    outX,
    outY,
  } = mesh

  const advect = (phase / (Math.PI * 2)) * cfg.gridAdvectPerCycle
  const f1 = cfg.fixedAmp1 + (1 - ampScale) * cfg.travelAmp1
  const tr1 = ampScale * cfg.travelAmp1
  const f2 = cfg.fixedAmp2 + (1 - ampScale) * cfg.travelAmp2
  const tr2 = ampScale * cfg.travelAmp2
  const cosP = Math.cos(phase)
  const sinP = Math.sin(phase)

  for (let c = 0; c < columns; c++) {
    const x = cfg.xStart + c * dx + advect
    colDx480[c] = x - 480
    colSin140[c] = Math.sin(x / 140)
    colCos140[c] = Math.cos(x / 140)
    colG1[c] = Math.exp(-(((x - 284) / 105) ** 2))
    colG2[c] = Math.exp(-(((x - 770) / 147) ** 2))
    colG3[c] = Math.exp(-(((x - 12) / 145) ** 2))
    colG4[c] = Math.exp(-(((x - 966) / 170) ** 2))

    const u1 = x / 98
    const u2 = x / 130
    const s1 = Math.sin(u1)
    const c1 = Math.cos(u1)
    const s2 = Math.sin(u2)
    const c2 = Math.cos(u2)
    const s1m = s1 * cosP - c1 * sinP
    const c1m = c1 * cosP + s1 * sinP
    const s2m = s2 * cosP - c2 * sinP
    const c2m = c2 * cosP + s2 * sinP
    colW1Sin[c] = f1 * s1 + tr1 * s1m
    colW1Cos[c] = f1 * c1 + tr1 * c1m
    colW2Cos[c] = f2 * c2 + tr2 * c2m
    colW2Sin[c] = f2 * s2 + tr2 * s2m
  }

  for (let r = 0; r < rows; r++) {
    const base = r * columns
    const sx = rowScaleX[r]
    const ox = rowOffsetX[r]
    const s3 = rowSin3T[r]
    const c3 = rowCos3T[r]
    const by = rowBaseY[r]
    const h1 = rowH1[r]
    const h2 = rowH2[r]
    const h3 = rowH3[r]
    const h4 = rowH4[r]
    const s51 = rowSin51T[r]
    const c51 = rowCos51T[r]
    const s42 = rowSin42T[r]
    const c42 = rowCos42T[r]

    for (let c = 0; c < columns; c++) {
      const idx = base + c
      outX[idx] = ox + colDx480[c] * sx + colSin140[c] * c3 + colCos140[c] * s3
      const height =
        h1 * colG1[c] +
        h2 * colG2[c] +
        h3 * colG3[c] +
        h4 * colG4[c] +
        colW1Sin[c] * c51 +
        colW1Cos[c] * s51 +
        colW2Cos[c] * c42 +
        colW2Sin[c] * s42
      outY[idx] = by - height
    }
  }
}

function StillMesh() {
  const mesh = createMeshBuffers(true)
  evaluateSurface(mesh, 0, 1)
  const { rows, columns, outX, outY } = mesh
  const pair = (i: number) => outX[i].toFixed(1) + ' ' + outY[i].toFixed(1)
  return (
    <svg className="akib-mesh" viewBox="0 0 960 540" preserveAspectRatio="none" aria-hidden="true">
      <g stroke="var(--forest, #0B5745)" strokeWidth="0.85" strokeOpacity={cfg.strokeOpacity} fill="var(--paper, #FAFAF8)">
        {Array.from({ length: rows }, (_, r) => {
          let line = ''
          let ribs = ''
          for (let c = 0; c < columns; c++) {
            const i = r * columns + c
            line += (c ? 'L' : 'M') + pair(i)
            if (r && c % 2 === 0) ribs += 'M' + pair(i - columns) + 'L' + pair(i)
          }
          return <path key={r} d={line + 'V760H-260Z' + ribs} />
        })}
      </g>
    </svg>
  )
}

export function SurfaceCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    if (!canvasRef.current) return
    const el = canvasRef.current
    const context = el.getContext('2d')
    if (!context) {
      setFallback(true)
      return
    }

    const ctx = context
    const preference = window.matchMedia(motionQuery)
    const small = window.matchMedia('(max-width: 767px)')

    let compact = small.matches
    let mesh = createMeshBuffers(compact)
    let reducedMotion = preference.matches
    let width = 0
    let height = 0
    let viewportWidth = 0
    let edgeMask: CanvasGradient | null = null
    let strokeRgba = getActiveStrokeColor()
    let phase = 0
    let visible = true
    let scrolling = false
    let scrollResumeTimer = 0
    let disposed = false
    let frame = 0
    let last = 0

    el.dataset.motionMode = reducedMotion ? 'reduced' : 'full'

    function buildEdgeMask(vw: number): CanvasGradient | null {
      if (vw <= 768) return null
      const gradient = ctx.createLinearGradient(0, 0, cfg.designWidth, 0)
      if (vw >= 2016) {
        gradient.addColorStop(0, '#000')
        gradient.addColorStop(0.25, '#000')
        gradient.addColorStop(0.35, 'rgba(0,0,0,0)')
        gradient.addColorStop(0.9, 'rgba(0,0,0,0)')
        gradient.addColorStop(1, '#000')
      } else if (vw >= 1552) {
        gradient.addColorStop(0, '#000')
        gradient.addColorStop(0.23, '#000')
        gradient.addColorStop(0.37, 'rgba(0,0,0,0)')
      } else if (vw <= 1024) {
        gradient.addColorStop(0, '#000')
        gradient.addColorStop(0.22, '#000')
        gradient.addColorStop(0.36, 'rgba(0,0,0,0)')
      } else {
        gradient.addColorStop(0, '#000')
        gradient.addColorStop(0.21, '#000')
        gradient.addColorStop(0.35, 'rgba(0,0,0,0)')
      }
      return gradient
    }

    function paint() {
      if (!width || !height) return
      const ampScale = reducedMotion ? cfg.reducedAmplitudeScale : 1
      evaluateSurface(mesh, phase, ampScale)

      const { rows, columns, outX, outY } = mesh
      ctx.globalCompositeOperation = 'source-over'
      ctx.clearRect(0, 0, cfg.designWidth, cfg.designHeight)
      ctx.fillStyle = '#000'
      ctx.strokeStyle = strokeRgba
      ctx.lineWidth = compact ? 1.12 : 0.78
      ctx.lineJoin = 'bevel'

      for (let r = 0; r < rows; r++) {
        const base = r * columns
        const end = base + columns

        if (r > 0) {
          ctx.globalCompositeOperation = 'destination-out'
          ctx.beginPath()
          ctx.moveTo(outX[base], outY[base])
          for (let i = base + 1; i < end; i++) {
            ctx.lineTo(outX[i], outY[i])
          }
          ctx.lineTo(1280, cfg.designHeight + 4)
          ctx.lineTo(-280, cfg.designHeight + 4)
          ctx.closePath()
          ctx.fill()
          ctx.globalCompositeOperation = 'source-over'
        }

        ctx.beginPath()
        ctx.moveTo(outX[base], outY[base])
        for (let i = base + 1; i < end; i++) {
          ctx.lineTo(outX[i], outY[i])
        }
        if (r > 0) {
          for (let i = base; i < end; i += 2) {
            ctx.moveTo(outX[i - columns], outY[i - columns])
            ctx.lineTo(outX[i], outY[i])
          }
        }
        ctx.stroke()
      }

      if (edgeMask) {
        ctx.globalCompositeOperation = 'destination-out'
        ctx.fillStyle = edgeMask
        ctx.fillRect(0, 0, cfg.designWidth, cfg.designHeight)
        ctx.globalCompositeOperation = 'source-over'
      }
    }

    const canRun = () =>
      !disposed && visible && !scrolling && !document.hidden && width > 0 && height > 0

    function tick(now: number) {
      frame = 0
      if (!canRun()) return
      if (last === 0) {
        last = now
        frame = requestAnimationFrame(tick)
        return
      }
      const elapsed = now - last
      if (elapsed < MIN_FRAME_MS) {
        frame = requestAnimationFrame(tick)
        return
      }
      const dt = Math.min(elapsed / 1000, 0.1)
      last = now
      const period = reducedMotion ? cfg.reducedCycleSeconds : cfg.cycleSeconds
      phase = (phase + (dt * Math.PI * 2) / period) % (Math.PI * 2)
      paint()
      frame = requestAnimationFrame(tick)
    }

    function schedule() {
      cancelAnimationFrame(frame)
      frame = 0
      last = 0
      if (canRun()) {
        frame = requestAnimationFrame(tick)
      }
    }

    function resize() {
      if (disposed) return
      const nextWidth = el.clientWidth
      const nextHeight = el.clientHeight
      const nextViewportWidth = window.innerWidth
      const nextCompact = small.matches
      const scale = Math.min(window.devicePixelRatio || 1, 1.5)
      const nextPixelW = Math.max(1, Math.round(nextWidth * scale))
      const nextPixelH = Math.max(1, Math.round(nextHeight * scale))

      if (
        nextWidth === width &&
        nextHeight === height &&
        nextViewportWidth === viewportWidth &&
        nextCompact === compact &&
        el.width === nextPixelW &&
        el.height === nextPixelH
      ) {
        return
      }

      width = nextWidth
      height = nextHeight
      viewportWidth = nextViewportWidth
      if (compact !== nextCompact) {
        compact = nextCompact
        mesh = createMeshBuffers(compact)
      }
      el.width = nextPixelW
      el.height = nextPixelH
      ctx.setTransform(el.width / cfg.designWidth, 0, 0, el.height / cfg.designHeight, 0, 0)
      edgeMask = buildEdgeMask(viewportWidth)
      paint()
      schedule()
    }

    function onMotionPreferenceChange() {
      reducedMotion = preference.matches
      el.dataset.motionMode = reducedMotion ? 'reduced' : 'full'
      paint()
      schedule()
    }

    function onScroll() {
      if (disposed || !visible) return
      if (!scrolling) {
        scrolling = true
        schedule()
      }
      window.clearTimeout(scrollResumeTimer)
      scrollResumeTimer = window.setTimeout(() => {
        scrolling = false
        schedule()
      }, 220)
    }

    const heroEl = el.closest<HTMLElement>('.hero') ?? el
    const visibility =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              visible = entry?.isIntersecting ?? true
              schedule()
            },
            { threshold: 0.01 },
          )
    const size = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize)
    const themeObserver =
      typeof MutationObserver === 'undefined'
        ? null
        : new MutationObserver(() => {
            const nextStroke = getActiveStrokeColor()
            if (nextStroke !== strokeRgba) {
              strokeRgba = nextStroke
              paint()
            }
          })

    resize()
    size?.observe(el)
    themeObserver?.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    window.addEventListener('resize', resize, { passive: true })
    visibility?.observe(heroEl)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', schedule)
    preference.addEventListener('change', onMotionPreferenceChange)

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      window.clearTimeout(scrollResumeTimer)
      size?.disconnect()
      themeObserver?.disconnect()
      window.removeEventListener('resize', resize)
      visibility?.disconnect()
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', schedule)
      preference.removeEventListener('change', onMotionPreferenceChange)
    }
  }, [])

  if (fallback) {
    return <StillMesh />
  }

  return <canvas className="akib-mesh" ref={canvasRef} aria-hidden="true" />
}

export default SurfaceCanvas
