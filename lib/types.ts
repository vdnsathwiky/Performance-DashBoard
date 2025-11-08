export interface DataPoint {
  timestamp: number
  value: number
  category?: string
  metadata?: Record<string, any>
}

export interface AggregatedDataPoint {
  timestamp: number
  value: number
  min: number
  max: number
  avg: number
  count: number
}

export interface ChartConfig {
  id: string
  type: "line" | "bar" | "scatter" | "heatmap"
  dataKey: string
  label: string
  color: string
  visible: boolean
  lineWidth?: number
  pointRadius?: number
}

export interface PerformanceMetrics {
  fps: number
  memoryUsage: number
  renderTime: number
  dataProcessingTime: number
  totalDataPoints: number
  lastUpdated: number
}

export interface TimeRange {
  start: number
  end: number
  label: string
}

export enum AggregationPeriod {
  RAW = "raw",
  ONE_MIN = "1min",
  FIVE_MIN = "5min",
  ONE_HOUR = "1hour",
}

export interface DashboardState {
  data: DataPoint[]
  timeRange: TimeRange
  aggregationPeriod: AggregationPeriod
  charts: ChartConfig[]
  isStreaming: boolean
  zoomLevel: number
  panOffset: number
  selectedDataRange?: { start: number; end: number }
}
