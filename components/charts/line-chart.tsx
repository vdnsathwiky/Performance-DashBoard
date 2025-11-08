"use client"

import { useEffect, useRef, useMemo } from "react"
import type { DataPoint, AggregatedDataPoint } from "@/lib/types"
import { CanvasRenderer, scaleValue } from "@/lib/canvas-utils"

interface LineChartProps {
  data: (DataPoint | AggregatedDataPoint)[]
  width: number
  height: number
  color?: string
  onFrameRender?: (renderTime: number) => void
}

export function LineChart({ data, width, height, color = "#3b82f6", onFrameRender }: LineChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rendererRef = useRef<CanvasRenderer | null>(null)
  const animationRef = useRef<number | null>(null)

  const stats = useMemo(() => {
    const values = data.map((d) => d.value)
    return {
      min: Math.min(...values),
      max: Math.max(...values),
    }
  }, [data])

  const padding = { top: 40, right: 40, bottom: 40, left: 60 }
  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  useEffect(() => {
    if (!canvasRef.current) return

    rendererRef.current = new CanvasRenderer(canvasRef.current)
    const renderer = rendererRef.current

    const render = () => {
      const startTime = performance.now()

      // Clear canvas
      renderer.clear()

      // Draw grid background
      renderer.drawRect(padding.left, padding.top, chartWidth, chartHeight, "#1a1a1a")

      // Draw grid lines
      const gridLines = 5
      for (let i = 0; i <= gridLines; i++) {
        const y = padding.top + (chartHeight / gridLines) * i
        renderer.drawLine(padding.left, y, width - padding.right, y, "#333333", 0.5)

        const value = stats.max - ((stats.max - stats.min) / gridLines) * i
        renderer.drawText(value.toFixed(0), padding.left - 10, y + 4, {
          color: "#666666",
          fontSize: 10,
          align: "right",
        })
      }

      // Draw data line
      if (data.length > 1) {
        renderer.ctx.strokeStyle = color
        renderer.ctx.lineWidth = 2
        renderer.ctx.beginPath()

        for (let i = 0; i < data.length; i++) {
          const point = data[i]
          const x = padding.left + (chartWidth / (data.length - 1)) * i
          const y = padding.top + chartHeight - scaleValue(point.value, stats.min, stats.max, 0, chartHeight)

          if (i === 0) renderer.ctx.moveTo(x, y)
          else renderer.ctx.lineTo(x, y)
        }

        renderer.ctx.stroke()
      }

      // Draw points (every nth point for performance)
      const pointStep = Math.max(1, Math.floor(data.length / 100))
      for (let i = 0; i < data.length; i += pointStep) {
        const point = data[i]
        const x = padding.left + (chartWidth / (data.length - 1)) * i
        const y = padding.top + chartHeight - scaleValue(point.value, stats.min, stats.max, 0, chartHeight)

        renderer.drawPoint(x, y, 3, color)
      }

      // Draw axes
      renderer.drawLine(padding.left, padding.top, padding.left, height - padding.bottom, "#666666", 1)
      renderer.drawLine(
        padding.left,
        height - padding.bottom,
        width - padding.right,
        height - padding.bottom,
        "#666666",
        1,
      )

      const endTime = performance.now()
      onFrameRender?.(endTime - startTime)

      animationRef.current = requestAnimationFrame(render)
    }

    render()

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [
    data,
    width,
    height,
    color,
    stats,
    padding.bottom,
    padding.left,
    padding.right,
    padding.top,
    chartHeight,
    chartWidth,
    onFrameRender,
  ])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full bg-surface rounded-lg"
      style={{ maxWidth: "100%", maxHeight: "100%" }}
    />
  )
}
