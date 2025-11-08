"use client"

import { useState } from "react"

interface DataExportButtonProps {
  dataPointCount: number
}

export function DataExportButton({ dataPointCount }: DataExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false)

  const handleExport = async () => {
    setIsExporting(true)
    try {
      // Simulate export delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      const exportData = {
        timestamp: new Date().toISOString(),
        dataPointCount,
        metrics: {
          description: "Performance dashboard data export",
          dataPoints: dataPointCount,
          exportedAt: new Date().toISOString(),
        },
      }

      const dataStr = JSON.stringify(exportData, null, 2)
      const dataBlob = new Blob([dataStr], { type: "application/json" })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement("a")
      link.href = url
      link.download = `performance-data-${Date.now()}.json`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Export failed:", error)
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <button
      onClick={handleExport}
      disabled={isExporting}
      className="flex-1 px-4 py-2 rounded font-medium bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
      title="Export performance data as JSON"
    >
      {isExporting ? "Exporting..." : "Export Data"}
    </button>
  )
}
