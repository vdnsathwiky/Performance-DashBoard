"use client"

import { useState } from "react"
import { AggregationPeriod } from "@/lib/types"
import { ChartHeightSlider } from "@/components/chart-height-slider"
import { DataExportButton } from "@/components/data-export-button"

interface EnhancedControlsProps {
  currentPeriod: AggregationPeriod
  onPeriodChange: (period: AggregationPeriod) => void
  isStreaming: boolean
  onStreamToggle: () => void
  chartHeight: number
  onChartHeightChange: (height: number) => void
  dataPointCount: number
}

export function EnhancedControls({
  currentPeriod,
  onPeriodChange,
  isStreaming,
  onStreamToggle,
  chartHeight,
  onChartHeightChange,
  dataPointCount,
}: EnhancedControlsProps) {
  const [showAdvanced, setShowAdvanced] = useState(false)

  const periods = [
    { value: AggregationPeriod.RAW, label: "Raw" },
    { value: AggregationPeriod.ONE_MIN, label: "1m" },
    { value: AggregationPeriod.FIVE_MIN, label: "5m" },
    { value: AggregationPeriod.ONE_HOUR, label: "1h" },
  ]

  return (
    <div className="space-y-4">
      {/* Main Controls */}
      <div className="bg-surface rounded-lg p-4 border border-border">
        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-foreground">Aggregation Period</label>
            <div className="flex gap-2">
              {periods.map((period) => (
                <button
                  key={period.value}
                  onClick={() => onPeriodChange(period.value)}
                  className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                    currentPeriod === period.value
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-surface-light text-foreground hover:bg-border"
                  }`}
                  title={`Switch to ${period.label} aggregation`}
                >
                  {period.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2 md:gap-3">
            <button
              onClick={onStreamToggle}
              className={`px-4 py-2 rounded font-medium transition-colors ${
                isStreaming
                  ? "bg-success text-foreground shadow-lg"
                  : "bg-surface-light text-foreground hover:bg-border"
              }`}
              title={isStreaming ? "Stop data streaming" : "Start data streaming"}
            >
              {isStreaming ? "Streaming: ON" : "Streaming: OFF"}
            </button>

            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="px-4 py-2 rounded font-medium bg-surface-light text-foreground hover:bg-border transition-colors"
              title="Show advanced controls"
            >
              {showAdvanced ? "Hide" : "Show"} Advanced
            </button>
          </div>
        </div>
      </div>

      {/* Advanced Controls */}
      {showAdvanced && (
        <div className="bg-surface rounded-lg p-4 border border-border space-y-4">
          <div>
            <label className="text-sm font-semibold text-foreground block mb-3">Chart Height</label>
            <ChartHeightSlider value={chartHeight} onChange={onChartHeightChange} />
          </div>

          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-semibold text-foreground">Data Management</label>
              <span className="text-xs text-muted-foreground">{dataPointCount.toLocaleString()} points</span>
            </div>
            <div className="flex gap-2">
              <DataExportButton dataPointCount={dataPointCount} />
              <button
                onClick={() => {
                  if (confirm("Reset all data and metrics?")) {
                    window.location.reload()
                  }
                }}
                className="flex-1 px-4 py-2 rounded font-medium bg-danger/10 text-danger hover:bg-danger/20 transition-colors text-sm"
                title="Clear all data"
              >
                Reset Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
