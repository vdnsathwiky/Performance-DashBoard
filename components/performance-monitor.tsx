"use client"

import type { PerformanceMetrics } from "@/lib/types"

interface PerformanceMonitorProps {
  metrics: PerformanceMetrics
  dataPointCount: number
}

export function PerformanceMonitor({ metrics, dataPointCount }: PerformanceMonitorProps) {
  const getStatusColor = (fps: number) => {
    if (fps >= 50) return "text-success"
    if (fps >= 30) return "text-warning"
    return "text-danger"
  }

  return (
    <div className="bg-surface rounded-lg p-4 border border-border">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">FPS</p>
          <p className={`text-2xl font-bold ${getStatusColor(metrics.fps)}`}>{metrics.fps}</p>
        </div>

        <div className="space-y-1">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Render Time</p>
          <p className="text-2xl font-bold text-info">{metrics.renderTime.toFixed(2)}ms</p>
        </div>

        <div className="space-y-1">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Memory</p>
          <p className="text-2xl font-bold text-warning">{metrics.memoryUsage.toFixed(1)}MB</p>
        </div>

        <div className="space-y-1">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Data Points</p>
          <p className="text-2xl font-bold text-primary">{dataPointCount.toLocaleString()}</p>
        </div>
      </div>
    </div>
  )
}
