export class PerformanceMonitor {
  private frameCount = 0
  private lastTime = performance.now()
  private fps = 60
  private renderTimes: number[] = []
  private maxSamples = 60

  measureFrame(callback: () => void): number {
    const startTime = performance.now()
    callback()
    const endTime = performance.now()
    const renderTime = endTime - startTime

    this.renderTimes.push(renderTime)
    if (this.renderTimes.length > this.maxSamples) {
      this.renderTimes.shift()
    }

    this.frameCount++
    const currentTime = performance.now()
    const elapsed = currentTime - this.lastTime

    if (elapsed >= 1000) {
      this.fps = this.frameCount
      this.frameCount = 0
      this.lastTime = currentTime
    }

    return renderTime
  }

  getFPS(): number {
    return this.fps
  }

  getAverageRenderTime(): number {
    if (this.renderTimes.length === 0) return 0
    return this.renderTimes.reduce((a, b) => a + b, 0) / this.renderTimes.length
  }

  getMemoryUsage(): number {
    if (performance.memory) {
      return Math.round((performance.memory.usedJSHeapSize / 1048576) * 100) / 100 // MB
    }
    return 0
  }

  reset() {
    this.frameCount = 0
    this.fps = 60
    this.renderTimes = []
    this.lastTime = performance.now()
  }
}

export function debounce<T extends (...args: any[]) => any>(func: T, wait: number): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null
      func(...args)
    }

    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

export function throttle<T extends (...args: any[]) => any>(func: T, limit: number): (...args: Parameters<T>) => void {
  let inThrottle: boolean

  return function (this: any, ...args: Parameters<T>) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}
