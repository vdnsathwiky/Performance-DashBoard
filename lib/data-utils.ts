import { type DataPoint, type AggregatedDataPoint, AggregationPeriod } from "./types"

export function generateRealisticData(pointCount: number, startTime: number = Date.now()): DataPoint[] {
  const data: DataPoint[] = []
  let value = 1000
  const volatility = 50

  for (let i = 0; i < pointCount; i++) {
    // Random walk with mean reversion
    const change = (Math.random() - 0.5) * volatility
    value = Math.max(800, Math.min(1200, value + change))

    data.push({
      timestamp: startTime - (pointCount - i - 1) * 100, // 100ms intervals
      value: Math.round(value + (Math.random() - 0.5) * 20),
      category: ["A", "B", "C"][i % 3],
    })
  }

  return data.sort((a, b) => a.timestamp - b.timestamp)
}

export function aggregateData(data: DataPoint[], period: AggregationPeriod): AggregatedDataPoint[] {
  if (period === AggregationPeriod.RAW) {
    return data.map((d) => ({
      ...d,
      min: d.value,
      max: d.value,
      avg: d.value,
      count: 1,
    }))
  }

  const periodMs = {
    [AggregationPeriod.ONE_MIN]: 60 * 1000,
    [AggregationPeriod.FIVE_MIN]: 5 * 60 * 1000,
    [AggregationPeriod.ONE_HOUR]: 60 * 60 * 1000,
    [AggregationPeriod.RAW]: 0,
  }[period]

  const buckets = new Map<number, DataPoint[]>()

  for (const point of data) {
    const bucketKey = Math.floor(point.timestamp / periodMs) * periodMs
    if (!buckets.has(bucketKey)) buckets.set(bucketKey, [])
    buckets.get(bucketKey)!.push(point)
  }

  const result: AggregatedDataPoint[] = []
  for (const [timestamp, points] of buckets) {
    const values = points.map((p) => p.value)
    result.push({
      timestamp,
      value: values.reduce((a, b) => a + b, 0) / values.length,
      min: Math.min(...values),
      max: Math.max(...values),
      avg: values.reduce((a, b) => a + b, 0) / values.length,
      count: points.length,
    })
  }

  return result.sort((a, b) => a.timestamp - b.timestamp)
}

export function filterDataByTimeRange(data: DataPoint[], startTime: number, endTime: number): DataPoint[] {
  return data.filter((d) => d.timestamp >= startTime && d.timestamp <= endTime)
}

export function calculateStats(data: DataPoint[]) {
  if (data.length === 0) return { min: 0, max: 0, avg: 0, latest: 0 }
  const values = data.map((d) => d.value)
  return {
    min: Math.min(...values),
    max: Math.max(...values),
    avg: values.reduce((a, b) => a + b, 0) / values.length,
    latest: values[values.length - 1],
  }
}
