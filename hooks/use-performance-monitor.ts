"use client"

import { useEffect, useRef, useState } from "react"
import type { PerformanceMetrics } from "@/lib/types"
import { PerformanceMonitor } from "@/lib/performance-utils"

export function usePerformanceMonitor() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 60,
    memoryUsage: 0,
    renderTime: 0,
    dataProcessingTime: 0,
    totalDataPoints: 0,
    lastUpdated: Date.now(),
  })

  const monitorRef = useRef(new PerformanceMonitor())

  useEffect(() => {
    const updateInterval = setInterval(() => {
      const monitor = monitorRef.current
      setMetrics({
        fps: monitor.getFPS(),
        memoryUsage: monitor.getMemoryUsage(),
        renderTime: Math.round(monitor.getAverageRenderTime() * 100) / 100,
        dataProcessingTime: 0,
        totalDataPoints: 0,
        lastUpdated: Date.now(),
      })
    }, 1000)

    return () => clearInterval(updateInterval)
  }, [])

  const measureFrame = (callback: () => void) => {
    monitorRef.current.measureFrame(callback)
  }

  const resetMetrics = () => {
    monitorRef.current.reset()
  }

  return {
    metrics,
    measureFrame,
    resetMetrics,
  }
}
