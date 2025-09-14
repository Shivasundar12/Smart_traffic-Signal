"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { processCCTVFrame, predictTrafficFlow, generateRealTimeAnalytics, type CCTVData } from "@/lib/cctv-ai-processor"

export function CCTVLiveFeed() {
  const [currentData, setCurrentData] = useState<CCTVData | null>(null)
  const [historicalData, setHistoricalData] = useState<CCTVData[]>([])
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsProcessing(true)

      // Simulate AI processing delay
      setTimeout(() => {
        const newData = processCCTVFrame()
        setCurrentData(newData)
        setHistoricalData((prev) => [...prev.slice(-9), newData]) // Keep last 10 entries
        setIsProcessing(false)
      }, 500)
    }, 3000) // Update every 3 seconds

    // Initial data
    const initialData = processCCTVFrame()
    setCurrentData(initialData)
    setHistoricalData([initialData])

    return () => clearInterval(interval)
  }, [])

  if (!currentData) return null

  const prediction = predictTrafficFlow(historicalData)
  const analytics = generateRealTimeAnalytics(currentData)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
      {/* Live CCTV Data */}
      <Card className="relative overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              📹 Live CCTV Analysis
              {isProcessing && <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>}
            </CardTitle>
            <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-green-500/20">
              AI Confidence: {Math.floor(currentData.aiConfidence * 100)}%
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{currentData.vehicleCount}</div>
              <div className="text-sm text-muted-foreground">Vehicles</div>
            </div>
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{currentData.pedestrianCount}</div>
              <div className="text-sm text-muted-foreground">Pedestrians</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Location:</span>
              <span className="text-sm font-medium">{currentData.location}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Avg Speed:</span>
              <span className="text-sm font-medium">{currentData.averageSpeed} mph</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Congestion:</span>
              <Badge
                variant={
                  currentData.congestionLevel === "high"
                    ? "destructive"
                    : currentData.congestionLevel === "medium"
                      ? "default"
                      : "secondary"
                }
                className="text-xs"
              >
                {currentData.congestionLevel.toUpperCase()}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Weather:</span>
              <span className="text-sm font-medium">{currentData.weatherCondition}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Predictions & Analytics */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">🤖 AI Predictions & Analytics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
              <div className="text-xl font-bold text-blue-600">{analytics.efficiency}%</div>
              <div className="text-xs text-muted-foreground">Efficiency</div>
            </div>
            <div className="text-center p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
              <div className="text-xl font-bold text-green-600">{analytics.safetyScore}%</div>
              <div className="text-xs text-muted-foreground">Safety</div>
            </div>
            <div className="text-center p-3 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
              <div className="text-xl font-bold text-purple-600">{analytics.environmentalImpact}%</div>
              <div className="text-xs text-muted-foreground">Eco Score</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Next Hour Prediction:</span>
              <span className="text-sm font-medium">{prediction.nextHourPrediction} vehicles</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Risk Level:</span>
              <Badge
                variant={
                  prediction.congestionRisk === "high"
                    ? "destructive"
                    : prediction.congestionRisk === "medium"
                      ? "default"
                      : "secondary"
                }
                className="text-xs"
              >
                {prediction.congestionRisk.toUpperCase()}
              </Badge>
            </div>
          </div>

          <div className="mt-4">
            <div className="text-sm font-medium mb-2">AI Recommendations:</div>
            <div className="space-y-1">
              {analytics.recommendations.slice(0, 2).map((rec, index) => (
                <div key={index} className="text-xs text-muted-foreground bg-muted/30 p-2 rounded">
                  • {rec}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
