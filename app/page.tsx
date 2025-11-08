"use client"

import { useState, useMemo } from "react"
import { useDataStream } from "@/hooks/use-data-stream"
import { usePerformanceMonitor } from "@/hooks/use-performance-monitor"
import { LineChart } from "@/components/charts/line-chart"
import { BarChart } from "@/components/charts/bar-chart"
import { AdvancedPerformanceDashboard } from "@/components/advanced-performance-dashboard"
import { EnhancedControls } from "@/components/enhanced-controls"

export default function Dashboard() {
  const { state, setAggregationPeriod, toggleStreaming, getFilteredData } = useDataStream(5000)
  const { metrics } = usePerformanceMonitor()
  const [chartHeight, setChartHeight] = useState(300)

  const filteredData = useMemo(() => getFilteredData(), [state.data, state.timeRange, state.aggregationPeriod])

  return (
    <main className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-foreground">Performance Dashboard</h1>
          <p className="text-muted-foreground">
            Real-time visualization of {state.data.length.toLocaleString()} data points at 60fps
          </p>
        </div>

        {/* Advanced Performance Dashboard */}
        <AdvancedPerformanceDashboard metrics={metrics} dataPointCount={state.data.length} />

        <EnhancedControls
          currentPeriod={state.aggregationPeriod}
          onPeriodChange={setAggregationPeriod}
          isStreaming={state.isStreaming}
          onStreamToggle={toggleStreaming}
          chartHeight={chartHeight}
          onChartHeightChange={setChartHeight}
          dataPointCount={state.data.length}
        />

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Line Chart */}
          <div className="bg-surface rounded-lg border border-border overflow-hidden">
            <div className="p-4 border-b border-border">
              <h2 className="text-lg font-semibold text-foreground">Line Chart</h2>
              <p className="text-sm text-muted-foreground">
                {filteredData.length.toLocaleString()} points | {state.aggregationPeriod}
              </p>
            </div>
            <div style={{ height: `${chartHeight}px` }}>
              <LineChart data={filteredData} width={500} height={chartHeight} color="#3b82f6" />
            </div>
          </div>

          {/* Bar Chart */}
          <div className="bg-surface rounded-lg border border-border overflow-hidden">
            <div className="p-4 border-b border-border">
              <h2 className="text-lg font-semibold text-foreground">Bar Chart</h2>
              <p className="text-sm text-muted-foreground">
                {filteredData.length.toLocaleString()} points | {state.aggregationPeriod}
              </p>
            </div>
            <div style={{ height: `${chartHeight}px` }}>
              <BarChart data={filteredData} width={500} height={chartHeight} color="#8b5cf6" />
            </div>
          </div>
        </div>

        {/* Info Panel */}
        <div className="bg-surface rounded-lg border border-border p-4">
          <h3 className="text-sm font-semibold text-foreground mb-3">System Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Framework</p>
              <p className="text-foreground font-medium">Next.js 16 + React 19</p>
            </div>
            <div>
              <p className="text-muted-foreground">Rendering</p>
              <p className="text-foreground font-medium">Canvas + RequestAnimationFrame</p>
            </div>
            <div>
              <p className="text-muted-foreground">Performance Target</p>
              <p className="text-foreground font-medium">60 FPS with 10k+ points</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
