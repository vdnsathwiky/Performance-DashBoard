"use client"

import { useEffect, useState, useMemo } from "react"
import type { PerformanceMetrics } from "@/lib/types"

interface PerformanceHistory {
  timestamp: number
  fps: number
  renderTime: number
  memoryUsage: number
}

interface AdvancedPerformanceDashboardProps {
  metrics: PerformanceMetrics
  dataPointCount: number
}

export function AdvancedPerformanceDashboard({ metrics, dataPointCount }: AdvancedPerformanceDashboardProps) {
  const [history, setHistory] = useState<PerformanceHistory[]>([])
  const maxHistoryLength = 60

  useEffect(() => {
    setHistory((prev) => {
      const newHistory = [
        ...prev,
        {
          timestamp: Date.now(),
          fps: metrics.fps,
          renderTime: metrics.renderTime,
          memoryUsage: metrics.memoryUsage,
        },
      ]
      return newHistory.slice(-maxHistoryLength)
    })
  }, [metrics.fps, metrics.renderTime, metrics.memoryUsage])

  const stats = useMemo(() => {
    if (history.length === 0) {
      return {
        avgFps: 0,
        minFps: 0,
        maxFps: 0,
        avgRenderTime: 0,
        maxRenderTime: 0,
        avgMemory: 0,
        memoryGrowth: 0,
      }
    }

    const fpsValues = history.map((h) => h.fps)
    const renderTimes = history.map((h) => h.renderTime)
    const memoryValues = history.map((h) => h.memoryUsage)

    const avgFps = fpsValues.reduce((a, b) => a + b, 0) / fpsValues.length
    const avgRenderTime = renderTimes.reduce((a, b) => a + b, 0) / renderTimes.length
    const avgMemory = memoryValues.reduce((a, b) => a + b, 0) / memoryValues.length

    const memoryGrowth = memoryValues[memoryValues.length - 1] - memoryValues[0]

    return {
      avgFps: Math.round(avgFps),
      minFps: Math.min(...fpsValues),
      maxFps: Math.max(...fpsValues),
      avgRenderTime: Math.round(avgRenderTime * 100) / 100,
      maxRenderTime: Math.round(Math.max(...renderTimes) * 100) / 100,
      avgMemory: Math.round(avgMemory * 100) / 100,
      memoryGrowth: Math.round(memoryGrowth * 100) / 100,
    }
  }, [history])

  const getHealthStatus = (fps: number) => {
    if (fps >= 50) return { status: "Excellent", color: "text-success" }
    if (fps >= 30) return { status: "Good", color: "text-warning" }
    return { status: "Poor", color: "text-danger" }
  }

  const health = getHealthStatus(metrics.fps)

  return (
    <div className="space-y-4">
      {/* Main Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-surface rounded-lg p-4 border border-border">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Current FPS</p>
          <p className={`text-3xl font-bold ${health.color}`}>{metrics.fps}</p>
          <p className="text-xs text-muted-foreground mt-2">{health.status}</p>
        </div>

        <div className="bg-surface rounded-lg p-4 border border-border">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Render Time</p>
          <p className="text-3xl font-bold text-info">{metrics.renderTime.toFixed(2)}ms</p>
          <p className="text-xs text-muted-foreground mt-2">Avg: {stats.avgRenderTime}ms</p>
        </div>

        <div className="bg-surface rounded-lg p-4 border border-border">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Memory</p>
          <p className="text-3xl font-bold text-warning">{metrics.memoryUsage.toFixed(1)}MB</p>
          <p className={`text-xs mt-2 ${stats.memoryGrowth > 0 ? "text-danger" : "text-success"}`}>
            {stats.memoryGrowth > 0 ? "+" : ""}
            {stats.memoryGrowth}MB
          </p>
        </div>

        <div className="bg-surface rounded-lg p-4 border border-border">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Data Points</p>
          <p className="text-3xl font-bold text-primary">{dataPointCount.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-2">Real-time</p>
        </div>
      </div>

      {/* Detailed Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* FPS Stats */}
        <div className="bg-surface rounded-lg p-4 border border-border">
          <h3 className="text-sm font-semibold text-foreground mb-4">FPS Statistics (Last 60s)</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Average</span>
              <span className="font-semibold text-foreground">{stats.avgFps}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Minimum</span>
              <span className="font-semibold text-danger">{stats.minFps}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Maximum</span>
              <span className="font-semibold text-success">{stats.maxFps}</span>
            </div>
          </div>
        </div>

        {/* Render Time Stats */}
        <div className="bg-surface rounded-lg p-4 border border-border">
          <h3 className="text-sm font-semibold text-foreground mb-4">Render Performance</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Average</span>
              <span className="font-semibold text-foreground">{stats.avgRenderTime}ms</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Maximum</span>
              <span className="font-semibold text-warning">{stats.maxRenderTime}ms</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Target Frame Time</span>
              <span className="font-semibold text-info">16.67ms</span>
            </div>
          </div>
        </div>
      </div>

      {/* Simple Performance Bar */}
      <div className="bg-surface rounded-lg p-4 border border-border">
        <h3 className="text-sm font-semibold text-foreground mb-3">Performance Timeline</h3>
        <div className="flex items-end gap-1 h-16">
          {history.map((h, i) => {
            const heightPercent = (h.fps / 60) * 100
            let barColor = "bg-success"
            if (h.fps < 30) barColor = "bg-danger"
            else if (h.fps < 50) barColor = "bg-warning"

            return (
              <div
                key={i}
                className={`flex-1 ${barColor} rounded-t opacity-75 hover:opacity-100 transition-opacity`}
                style={{ height: `${Math.max(5, heightPercent)}%` }}
                title={`${h.fps} FPS`}
              />
            )
          })}
        </div>
        <div className="flex justify-between text-xs text-muted-foreground mt-2">
          <span>0s</span>
          <span>30s</span>
          <span>60s</span>
        </div>
      </div>
    </div>
  )
}
