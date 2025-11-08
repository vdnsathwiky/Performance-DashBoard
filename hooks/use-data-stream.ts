"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { type DataPoint, type DashboardState, AggregationPeriod } from "@/lib/types"
import { generateRealisticData, aggregateData, filterDataByTimeRange } from "@/lib/data-utils"

export function useDataStream(initialDataCount = 1000, updateInterval = 100) {
  const [state, setState] = useState<DashboardState>({
    data: [],
    timeRange: { start: 0, end: Date.now(), label: "Last 12 hours" },
    aggregationPeriod: AggregationPeriod.RAW,
    charts: [
      {
        id: "chart-1",
        type: "line",
        dataKey: "value",
        label: "Main Metric",
        color: "#3b82f6",
        visible: true,
        lineWidth: 2,
      },
    ],
    isStreaming: true,
    zoomLevel: 1,
    panOffset: 0,
  })

  const dataRef = useRef<DataPoint[]>([])
  const streamIntervalRef = useRef<NodeJS.Timeout | null>(null)

  // Initialize with realistic data
  useEffect(() => {
    const initialData = generateRealisticData(initialDataCount)
    dataRef.current = initialData
    setState((prev) => ({
      ...prev,
      data: initialData,
      timeRange: {
        start: initialData[0]?.timestamp || 0,
        end: initialData[initialData.length - 1]?.timestamp || Date.now(),
        label: "Last 12 hours",
      },
    }))
  }, [initialDataCount])

  // Stream new data at regular intervals
  useEffect(() => {
    if (!state.isStreaming) return

    streamIntervalRef.current = setInterval(() => {
      setState((prev) => {
        let newData = [...dataRef.current]

        // Add new data point
        const lastPoint = newData[newData.length - 1]
        const newValue = (lastPoint?.value || 1000) + (Math.random() - 0.5) * 50

        const newPoint: DataPoint = {
          timestamp: Date.now(),
          value: Math.max(800, Math.min(1200, newValue)),
          category: ["A", "B", "C"][newData.length % 3],
        }

        newData.push(newPoint)

        // Keep only last 20000 points for memory efficiency
        if (newData.length > 20000) {
          newData = newData.slice(-20000)
        }

        dataRef.current = newData

        return {
          ...prev,
          data: newData,
          timeRange: {
            start: newData[0]?.timestamp || prev.timeRange.start,
            end: newPoint.timestamp,
            label: "Live data",
          },
        }
      })
    }, updateInterval)

    return () => {
      if (streamIntervalRef.current) clearInterval(streamIntervalRef.current)
    }
  }, [state.isStreaming, updateInterval])

  const setAggregationPeriod = useCallback((period: AggregationPeriod) => {
    setState((prev) => ({
      ...prev,
      aggregationPeriod: period,
    }))
  }, [])

  const toggleStreaming = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isStreaming: !prev.isStreaming,
    }))
  }, [])

  const setTimeRange = useCallback((start: number, end: number) => {
    setState((prev) => ({
      ...prev,
      timeRange: {
        ...prev.timeRange,
        start,
        end,
      },
    }))
  }, [])

  const setZoomLevel = useCallback((zoom: number) => {
    setState((prev) => ({
      ...prev,
      zoomLevel: Math.max(1, Math.min(10, zoom)),
    }))
  }, [])

  const updateChartVisibility = useCallback((chartId: string, visible: boolean) => {
    setState((prev) => ({
      ...prev,
      charts: prev.charts.map((c) => (c.id === chartId ? { ...c, visible } : c)),
    }))
  }, [])

  const getFilteredData = useCallback(
    (period?: AggregationPeriod) => {
      const aggPeriod = period || state.aggregationPeriod
      const filtered = filterDataByTimeRange(dataRef.current, state.timeRange.start, state.timeRange.end)
      return aggPeriod === AggregationPeriod.RAW ? filtered : aggregateData(filtered, aggPeriod)
    },
    [state.aggregationPeriod, state.timeRange],
  )

  return {
    state,
    setAggregationPeriod,
    toggleStreaming,
    setTimeRange,
    setZoomLevel,
    updateChartVisibility,
    getFilteredData,
  }
}
