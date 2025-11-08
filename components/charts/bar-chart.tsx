"use client"

import { useEffect, useRef, useMemo } from "react"
import type { DataPoint, AggregatedDataPoint } from "@/lib/types"
import { CanvasRenderer, scaleValue } from "@/lib/canvas-utils"

interface BarChartProps {
  data: (DataPoint | AggregatedDataPoint)[]
  width: number
  height: number
  color?: string
  onFrameRender?: (renderTime: number) => void
}

export function BarChart({ data, width, height, color = "#8b5cf6", onFrameRender }: BarChartProps) {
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

      renderer.clear()
      renderer.drawRect(padding.left, padding.top, chartWidth, chartHeight, "#1a1a1a")

      // Draw grid lines
      const gridLines = 5
      for (let i = 0; i <= gridLines; i++) {
        const y = padding.top + (chartHeight / gridLines) * i
        renderer.drawLine(padding.left, y, width - padding.right, y, "#333333", 0.5)
      }

      // Draw bars
      const barWidth = Math.max(1, chartWidth / data.length - 2)
      for (let i = 0; i < data.length; i++) {
        const point = data[i]
        const x = padding.left + (chartWidth / data.length) * i + 1
        const barHeight = scaleValue(point.value, stats.min, stats.max, 0, chartHeight)
        const y = padding.top + chartHeight - barHeight

        renderer.drawRect(x, y, barWidth, barHeight, color)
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
  }, [data, width, height, color, stats, padding, chartHeight, chartWidth, onFrameRender])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full bg-surface rounded-lg"
      style={{ maxWidth: "100%", maxHeight: "100%" }}
    />
  )
}
