export class CanvasRenderer {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private pixelRatio: number

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    const ctx = canvas.getContext("2d")
    if (!ctx) throw new Error("Could not get 2D context")
    this.ctx = ctx
    this.pixelRatio = window.devicePixelRatio || 1
    this.setupHighDPI()
  }

  private setupHighDPI() {
    const width = this.canvas.clientWidth
    const height = this.canvas.clientHeight

    this.canvas.width = width * this.pixelRatio
    this.canvas.height = height * this.pixelRatio
    this.ctx.scale(this.pixelRatio, this.pixelRatio)
  }

  clear(color = "#0f0f0f") {
    const width = this.canvas.clientWidth
    const height = this.canvas.clientHeight
    this.ctx.fillStyle = color
    this.ctx.fillRect(0, 0, width, height)
  }

  drawLine(x1: number, y1: number, x2: number, y2: number, color: string, width = 1) {
    this.ctx.strokeStyle = color
    this.ctx.lineWidth = width
    this.ctx.beginPath()
    this.ctx.moveTo(x1, y1)
    this.ctx.lineTo(x2, y2)
    this.ctx.stroke()
  }

  drawPoint(x: number, y: number, radius: number, color: string, fill = true) {
    this.ctx.fillStyle = color
    this.ctx.strokeStyle = color
    this.ctx.beginPath()
    this.ctx.arc(x, y, radius, 0, Math.PI * 2)
    if (fill) this.ctx.fill()
    else this.ctx.stroke()
  }

  drawText(
    text: string,
    x: number,
    y: number,
    options?: { color?: string; fontSize?: number; align?: CanvasTextAlign },
  ) {
    this.ctx.fillStyle = options?.color || "#ffffff"
    this.ctx.font = `${options?.fontSize || 12}px sans-serif`
    this.ctx.textAlign = options?.align || "left"
    this.ctx.fillText(text, x, y)
  }

  drawRect(x: number, y: number, width: number, height: number, color: string, fill = true) {
    this.ctx.fillStyle = color
    this.ctx.strokeStyle = color
    if (fill) this.ctx.fillRect(x, y, width, height)
    else this.ctx.strokeRect(x, y, width, height)
  }

  getContext() {
    return this.ctx
  }

  getCanvas() {
    return this.canvas
  }

  getSize() {
    return {
      width: this.canvas.clientWidth,
      height: this.canvas.clientHeight,
    }
  }
}

export function scaleValue(
  value: number,
  minValue: number,
  maxValue: number,
  minScreen: number,
  maxScreen: number,
): number {
  if (minValue === maxValue) return (minScreen + maxScreen) / 2
  return minScreen + ((value - minValue) / (maxValue - minValue)) * (maxScreen - minScreen)
}
