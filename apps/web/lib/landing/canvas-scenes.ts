import { LANDING_COLORS } from './constants'

export type SceneType =
  | 'economy'
  | 'tasks'
  | 'workers'
  | 'ai'
  | 'crypto'
  | 'reputation'
  | 'marketplace'

type Particle = { x: number, y: number, vx: number, vy: number, size: number, alpha: number }

const createParticles = (count: number, w: number, h: number): Particle[] =>
  Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.6,
    vy: (Math.random() - 0.5) * 0.6,
    size: Math.random() * 2 + 0.5,
    alpha: Math.random() * 0.5 + 0.2,
  }))

const drawOrb = (
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  progress: number,
  hue: number,
) => {
  const gradient = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius)
  gradient.addColorStop(0, `hsla(${hue}, 80%, 65%, 0.9)`)
  gradient.addColorStop(0.5, `hsla(${hue}, 70%, 45%, 0.4)`)
  gradient.addColorStop(1, 'rgba(0,0,0,0)')

  ctx.save()
  ctx.globalCompositeOperation = 'screen'
  ctx.fillStyle = gradient
  ctx.beginPath()
  ctx.arc(cx, cy, radius * (0.8 + progress * 0.4), 0, Math.PI * 2)
  ctx.fill()

  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 + progress * Math.PI * 2
    const orbitR = radius * (1.2 + Math.sin(progress * Math.PI) * 0.3)
    const px = cx + Math.cos(angle) * orbitR
    const py = cy + Math.sin(angle) * orbitR * 0.6
    ctx.fillStyle = `hsla(${hue + i * 8}, 70%, 60%, ${0.3 + progress * 0.4})`
    ctx.beginPath()
    ctx.arc(px, py, 3 + progress * 4, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

const drawGrid = (ctx: CanvasRenderingContext2D, w: number, h: number, progress: number) => {
  ctx.strokeStyle = `rgba(255,255,255,${0.03 + progress * 0.04})`
  ctx.lineWidth = 1
  const spacing = 40
  const offset = progress * spacing
  for (let x = -offset; x < w; x += spacing) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, h)
    ctx.stroke()
  }
  for (let y = -offset; y < h; y += spacing) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(w, y)
    ctx.stroke()
  }
}

const sceneParticles = new Map<SceneType, Particle[]>()

const getParticles = (scene: SceneType, w: number, h: number) => {
  const key = scene
  if (!sceneParticles.has(key)) {
    sceneParticles.set(key, createParticles(80, w, h))
  }
  return sceneParticles.get(key)!
}

const drawParticles = (
  ctx: CanvasRenderingContext2D,
  particles: Particle[],
  w: number,
  h: number,
  color: string,
) => {
  particles.forEach((p) => {
    p.x += p.vx
    p.y += p.vy
    if (p.x < 0) p.x = w
    if (p.x > w) p.x = 0
    if (p.y < 0) p.y = h
    if (p.y > h) p.y = 0
    ctx.fillStyle = color.replace('ALPHA', String(p.alpha))
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
    ctx.fill()
  })
}

export const renderProceduralScene = (
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  scene: SceneType,
  progress: number,
  heroImage?: HTMLImageElement | null,
) => {
  const bg = ctx.createLinearGradient(0, 0, 0, h)
  bg.addColorStop(0, LANDING_COLORS.bgDeep)
  bg.addColorStop(0.5, LANDING_COLORS.bgMid)
  bg.addColorStop(1, LANDING_COLORS.bgLight)
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  drawGrid(ctx, w, h, progress)
  const particles = getParticles(scene, w, h)

  const cx = w * 0.5
  const cy = h * 0.45

  switch (scene) {
    case 'economy': {
      if (heroImage?.complete) {
        ctx.save()
        ctx.globalAlpha = 0.85
        const scale = 0.6 + progress * 0.3
        const imgW = heroImage.width * scale * (w / 1920)
        const imgH = heroImage.height * scale * (h / 1080)
        ctx.drawImage(heroImage, cx - imgW / 2, cy - imgH / 2, imgW, imgH)
        ctx.restore()
      } else {
        drawOrb(ctx, cx, cy, Math.min(w, h) * 0.25, progress, 150)
      }
      drawParticles(ctx, particles, w, h, 'rgba(48,164,108,ALPHA)')
      break
    }
    case 'tasks': {
      drawOrb(ctx, cx * 0.7, cy, Math.min(w, h) * 0.15, progress, 160)
      for (let i = 0; i < 8; i++) {
        const t = (progress + i * 0.1) % 1
        const x = w * 0.2 + i * (w * 0.08)
        const y = h * 0.3 + Math.sin(t * Math.PI * 2) * 40
        ctx.fillStyle = `rgba(255,255,255,${0.04 + t * 0.08})`
        ctx.strokeStyle = LANDING_COLORS.cardBorder
        ctx.lineWidth = 1
        const cardW = 120
        const cardH = 70
        ctx.beginPath()
        ctx.roundRect(x, y, cardW, cardH, 8)
        ctx.fill()
        ctx.stroke()
      }
      drawParticles(ctx, particles, w, h, 'rgba(100,180,255,ALPHA)')
      break
    }
    case 'workers': {
      drawOrb(ctx, cx, cy, Math.min(w, h) * 0.2, progress, 35)
      ctx.fillStyle = `rgba(255,200,100,${0.1 + progress * 0.15})`
      ctx.beginPath()
      ctx.arc(cx, cy, 60 + progress * 40, 0, Math.PI * 2)
      ctx.fill()
      drawParticles(ctx, particles, w, h, 'rgba(255,180,80,ALPHA)')
      break
    }
    case 'ai': {
      drawOrb(ctx, cx, cy, Math.min(w, h) * 0.22, progress, 140)
      ctx.strokeStyle = LANDING_COLORS.success
      ctx.lineWidth = 2
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2 + progress * 0.5
        ctx.globalAlpha = 0.3 + progress * 0.5
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(cx + Math.cos(angle) * 200, cy + Math.sin(angle) * 200)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
      drawParticles(ctx, particles, w, h, 'rgba(48,164,108,ALPHA)')
      break
    }
    case 'crypto': {
      for (let i = 0; i < 5; i++) {
        const t = (progress + i * 0.15) % 1
        const x1 = w * 0.2
        const x2 = w * 0.8
        const y = h * 0.3 + i * 60
        ctx.strokeStyle = `rgba(48,164,108,${0.3 + t * 0.5})`
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(x1, y)
        ctx.bezierCurveTo(w * 0.4, y - 40, w * 0.6, y + 40, x2, y)
        ctx.stroke()
        ctx.fillStyle = LANDING_COLORS.success
        ctx.beginPath()
        ctx.arc(x1 + (x2 - x1) * t, y, 5, 0, Math.PI * 2)
        ctx.fill()
      }
      drawParticles(ctx, particles, w, h, 'rgba(48,164,108,ALPHA)')
      break
    }
    case 'reputation': {
      const helixH = h * 0.5
      for (let i = 0; i < 40; i++) {
        const t = i / 40 + progress
        const x = cx + Math.sin(t * Math.PI * 4) * 80
        const y = h * 0.25 + (i / 40) * helixH
        ctx.fillStyle = `hsla(${140 + i * 2}, 60%, 55%, ${0.4 + (i / 40) * 0.5})`
        ctx.beginPath()
        ctx.arc(x, y, 4, 0, Math.PI * 2)
        ctx.fill()
      }
      drawParticles(ctx, particles, w, h, 'rgba(200,180,100,ALPHA)')
      break
    }
    case 'marketplace': {
      drawOrb(ctx, cx, cy, Math.min(w, h) * 0.3, progress, 150)
      drawOrb(ctx, cx * 0.3, cy * 0.8, Math.min(w, h) * 0.1, progress, 180)
      drawOrb(ctx, cx * 1.4, cy * 0.6, Math.min(w, h) * 0.12, progress, 120)
      drawParticles(ctx, particles, w, h, 'rgba(150,200,255,ALPHA)')
      break
    }
  }

  const vignette = ctx.createRadialGradient(cx, cy, h * 0.2, cx, cy, h * 0.8)
  vignette.addColorStop(0, 'rgba(0,0,0,0)')
  vignette.addColorStop(1, 'rgba(17,17,17,0.7)')
  ctx.fillStyle = vignette
  ctx.fillRect(0, 0, w, h)
}

export const renderFrameToCanvas = (
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  frame: ImageBitmap | undefined,
  scene: SceneType,
  progress: number,
  heroImage?: HTMLImageElement | null,
) => {
  if (frame) {
    ctx.drawImage(frame, 0, 0, w, h)
    const overlay = ctx.createLinearGradient(0, 0, 0, h)
    overlay.addColorStop(0, 'rgba(17,17,17,0.3)')
    overlay.addColorStop(0.5, 'rgba(17,17,17,0.1)')
    overlay.addColorStop(1, 'rgba(17,17,17,0.5)')
    ctx.fillStyle = overlay
    ctx.fillRect(0, 0, w, h)
    return
  }
  renderProceduralScene(ctx, w, h, scene, progress, heroImage)
}
