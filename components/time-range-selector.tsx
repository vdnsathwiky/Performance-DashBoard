"use client"

import { AggregationPeriod } from "@/lib/types"

interface TimeRangeSelectorProps {
  currentPeriod: AggregationPeriod
  onPeriodChange: (period: AggregationPeriod) => void
  isStreaming: boolean
  onStreamToggle: () => void
}

export function TimeRangeSelector({
  currentPeriod,
  onPeriodChange,
  isStreaming,
  onStreamToggle,
}: TimeRangeSelectorProps) {
  return (
    <div className="bg-surface rounded-lg p-4 border border-border flex flex-wrap gap-3">
      <div className="flex gap-2 flex-1 min-w-full md:min-w-fit">
        <label className="text-sm font-medium text-foreground flex items-center">Aggregation:</label>
        <div className="flex gap-2">
          {[
            AggregationPeriod.RAW,
            AggregationPeriod.ONE_MIN,
            AggregationPeriod.FIVE_MIN,
            AggregationPeriod.ONE_HOUR,
          ].map((period) => (
            <button
              key={period}
              onClick={() => onPeriodChange(period)}
              className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                currentPeriod === period
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface-light text-foreground hover:bg-border"
              }`}
            >
              {period === AggregationPeriod.RAW
                ? "Raw"
                : period === AggregationPeriod.ONE_MIN
                  ? "1m"
                  : period === AggregationPeriod.FIVE_MIN
                    ? "5m"
                    : "1h"}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onStreamToggle}
        className={`px-4 py-2 rounded font-medium transition-colors ${
          isStreaming ? "bg-success text-foreground" : "bg-surface-light text-foreground hover:bg-border"
        }`}
      >
        {isStreaming ? "Streaming: ON" : "Streaming: OFF"}
      </button>
    </div>
  )
}
