"use client"

import { useState } from "react"

interface ChartHeightSliderProps {
  value: number
  onChange: (height: number) => void
}

export function ChartHeightSlider({ value, onChange }: ChartHeightSliderProps) {
  const [isDragging, setIsDragging] = useState(false)

  const minHeight = 200
  const maxHeight = 600

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-4">
        <input
          type="range"
          min={minHeight}
          max={maxHeight}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          className="flex-1 h-2 bg-surface-light rounded appearance-none cursor-pointer accent-primary"
          title="Adjust chart height"
        />
        <div className="w-16 bg-surface-light rounded px-3 py-1 text-sm font-medium text-foreground text-center">
          {value}px
        </div>
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{minHeight}px</span>
        <span>{maxHeight}px</span>
      </div>
    </div>
  )
}
