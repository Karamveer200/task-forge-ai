export type VideoFrameSet = {
  frames: ImageBitmap[]
  width: number
  height: number
}

const frameCache = new Map<string, Promise<VideoFrameSet | null>>()

const seekTo = (video: HTMLVideoElement, time: number) =>
  new Promise<void>((resolve, reject) => {
    const handleSeeked = () => {
      video.removeEventListener('seeked', handleSeeked)
      video.removeEventListener('error', handleError)
      resolve()
    }
    const handleError = () => {
      video.removeEventListener('seeked', handleSeeked)
      video.removeEventListener('error', handleError)
      reject(new Error(`Failed to seek video to ${time}`))
    }
    video.addEventListener('seeked', handleSeeked)
    video.addEventListener('error', handleError)
    video.currentTime = time
  })

export const extractVideoFrames = async (
  src: string,
  frameCount = 48,
): Promise<VideoFrameSet | null> => {
  if (typeof window === 'undefined') return null

  const cached = frameCache.get(src)
  if (cached) return cached

  const promise = (async () => {
    try {
      const head = await fetch(src, { method: 'HEAD' })
      if (!head.ok) return null

      const video = document.createElement('video')
      video.crossOrigin = 'anonymous'
      video.muted = true
      video.playsInline = true
      video.preload = 'auto'
      video.src = src

      await new Promise<void>((resolve, reject) => {
        video.onloadedmetadata = () => resolve()
        video.onerror = () => reject(new Error(`Failed to load video: ${src}`))
      })

      const width = video.videoWidth || 1920
      const height = video.videoHeight || 1080
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')
      if (!ctx) return null

      const duration = video.duration
      const frames: ImageBitmap[] = []

      for (let i = 0; i < frameCount; i++) {
        const time = duration > 0 ? (duration * i) / Math.max(frameCount - 1, 1) : 0
        await seekTo(video, time)
        ctx.drawImage(video, 0, 0, width, height)
        frames.push(await createImageBitmap(canvas))
      }

      video.src = ''
      video.load()
      return { frames, width, height }
    } catch {
      return null
    }
  })()

  frameCache.set(src, promise)
  return promise
}

export const getFrameIndex = (progress: number, frameCount: number) =>
  Math.min(frameCount - 1, Math.max(0, Math.floor(progress * (frameCount - 1))))
