"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { optimizeSignalTiming, type TrafficPrediction } from "@/lib/ai-predictions"
import { RealTimeDataManager } from "@/lib/real-time-data"

export default function AdaptiveLightsPage() {
  const [aiPrediction, setAiPrediction] = useState<TrafficPrediction | null>(null)
  const [signalOptimization, setSignalOptimization] = useState({
    greenTime: 30,
    redTime: 15,
    optimization: "Standard timing",
  })
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [currentPhase, setCurrentPhase] = useState("Green - North/South")
  const [manualMode, setManualMode] = useState(false)
  const [phaseTimer, setPhaseTimer] = useState(30)
  const [intersectionLoad, setIntersectionLoad] = useState([65])
  const [optimizationLevel, setOptimizationLevel] = useState([75])
  const [predictionAccuracy, setPredictionAccuracy] = useState(94.5)
  const [mlModelVersion, setMlModelVersion] = useState("v2.1.3")
  const [historicalData, setHistoricalData] = useState<number[]>([])

  useEffect(() => {
    const dataManager = RealTimeDataManager.getInstance()

    // Subscribe to AI traffic predictions
    const trafficSubscription = dataManager.subscribeToTrafficData((prediction) => {
      setAiPrediction(prediction)
      setHistoricalData((prev) => [...prev.slice(-20), prediction.vehicleCount]) // Keep last 20 data points

      // Update prediction accuracy based on confidence
      setPredictionAccuracy((prev) => prev * 0.9 + prediction.confidence * 100 * 0.1)
    })

    const interval = setInterval(() => {
      if (!manualMode && aiPrediction) {
        // Use AI optimization for signal timing
        const pedestrianCount = Math.floor(Math.random() * 10) + 2
        const optimization = optimizeSignalTiming(aiPrediction, pedestrianCount)
        setSignalOptimization(optimization)

        setPhaseTimer((prev) => {
          if (prev <= 1) {
            const phases = [
              "Green - North/South",
              "Yellow - North/South",
              "Red - North/South",
              "Green - East/West",
              "Yellow - East/West",
              "Red - East/West",
            ]
            const currentIndex = phases.indexOf(currentPhase)
            setCurrentPhase(phases[(currentIndex + 1) % phases.length])
            return optimization.greenTime
          }
          return prev - 1
        })
      }
    }, 1000)

    return () => {
      clearInterval(interval)
      dataManager.unsubscribe(trafficSubscription)
    }
  }, [manualMode, currentPhase, aiPrediction])

  const optimizeSignals = async () => {
    setIsOptimizing(true)

    // Simulate AI processing time
    setTimeout(() => {
      if (aiPrediction) {
        const pedestrianCount = Math.floor(Math.random() * 15) + 5
        const optimization = optimizeSignalTiming(aiPrediction, pedestrianCount)
        setSignalOptimization(optimization)

        // Update ML model version to show continuous learning
        const versions = ["v2.1.3", "v2.1.4", "v2.2.0", "v2.2.1"]
        setMlModelVersion(versions[Math.floor(Math.random() * versions.length)])
      }
      setIsOptimizing(false)
    }, 3000)
  }

  const toggleManualMode = () => {
    setManualMode(!manualMode)
  }

  const changePhaseManually = () => {
    const phases = [
      "Green - North/South",
      "Yellow - North/South",
      "Red - North/South",
      "Green - East/West",
      "Yellow - East/West",
      "Red - East/West",
    ]
    const currentIndex = phases.indexOf(currentPhase)
    setCurrentPhase(phases[(currentIndex + 1) % phases.length])
    setPhaseTimer(signalOptimization.greenTime)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
              <span className="text-secondary-foreground font-bold text-sm">🚦</span>
            </div>
            <span className="font-bold text-xl text-foreground">Smart Traffic AI</span>
          </Link>
          <Button variant="outline" asChild>
            <Link href="/">← Back to Home</Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <Badge variant="secondary" className="mb-4">
              🚦 Adaptive Traffic Lights • AI-Powered
            </Badge>
            <h1 className="text-4xl font-bold text-foreground mb-4">AI-Powered Signal Optimization</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Experience real-time traffic signal optimization powered by machine learning that adapts to current
              conditions and reduces wait times.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <Badge variant="outline" className="bg-green-50 border-green-200">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                ML Model {mlModelVersion}
              </Badge>
              <Badge variant="outline" className="bg-blue-50 border-blue-200">
                Accuracy: {predictionAccuracy.toFixed(1)}%
              </Badge>
              {aiPrediction && (
                <Badge variant="outline" className="bg-purple-50 border-purple-200">
                  Confidence: {(aiPrediction.confidence * 100).toFixed(1)}%
                </Badge>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Live Traffic Simulation */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🚦</span>
                  AI Traffic Signal
                  <div className="flex items-center gap-1 ml-auto">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-muted-foreground">Live</span>
                  </div>
                </CardTitle>
                <CardDescription>AI-optimized intersection with real-time predictions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 relative">
                    <div className="w-full h-full bg-gray-800 rounded-lg flex flex-col justify-center items-center">
                      <div
                        className={`w-6 h-6 rounded-full mb-2 ${currentPhase.includes("Red") ? "bg-red-500 shadow-lg shadow-red-500/50" : "bg-red-200"}`}
                      ></div>
                      <div
                        className={`w-6 h-6 rounded-full mb-2 ${currentPhase.includes("Yellow") ? "bg-yellow-500 shadow-lg shadow-yellow-500/50" : "bg-yellow-200"}`}
                      ></div>
                      <div
                        className={`w-6 h-6 rounded-full ${currentPhase.includes("Green") ? "bg-green-500 shadow-lg shadow-green-500/50" : "bg-green-200"}`}
                      ></div>
                    </div>
                  </div>
                  <p className="font-medium">{currentPhase}</p>
                  <p className="text-sm text-muted-foreground">Time Remaining: {phaseTimer}s</p>
                  <p className="text-xs text-blue-600 mt-1">{signalOptimization.optimization}</p>
                </div>

                {aiPrediction && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>AI Predicted Traffic</span>
                      <span>{aiPrediction.vehicleCount} vehicles</span>
                    </div>
                    <Progress value={(aiPrediction.vehicleCount / 80) * 100} className="h-2" />

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex justify-between">
                        <span>Avg Speed:</span>
                        <span>{aiPrediction.averageSpeed} km/h</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Wait Time:</span>
                        <span>{aiPrediction.predictedWaitTime}s</span>
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <Badge
                        variant={
                          aiPrediction.congestionLevel === "low"
                            ? "default"
                            : aiPrediction.congestionLevel === "medium"
                              ? "secondary"
                              : "destructive"
                        }
                        className="text-xs"
                      >
                        {aiPrediction.congestionLevel.toUpperCase()} CONGESTION
                      </Badge>
                    </div>
                  </div>
                )}

                <div className="space-y-4 border-t pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Manual Override</span>
                    <Button variant={manualMode ? "default" : "outline"} size="sm" onClick={toggleManualMode}>
                      {manualMode ? "AI Mode" : "Manual Mode"}
                    </Button>
                  </div>

                  {manualMode && (
                    <Button onClick={changePhaseManually} variant="outline" className="w-full bg-transparent">
                      Change Phase
                    </Button>
                  )}
                </div>

                <Button onClick={optimizeSignals} disabled={isOptimizing} className="w-full">
                  {isOptimizing ? "AI Optimizing..." : "🧠 Run AI Optimization"}
                </Button>
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">📊</span>
                  AI Performance Metrics
                </CardTitle>
                <CardDescription>Real-time machine learning optimization results</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">-40%</div>
                    <div className="text-sm text-muted-foreground">Wait Time</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">+25%</div>
                    <div className="text-sm text-muted-foreground">Throughput</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">{predictionAccuracy.toFixed(0)}%</div>
                    <div className="text-sm text-muted-foreground">AI Accuracy</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">-15%</div>
                    <div className="text-sm text-muted-foreground">Emissions</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      AI Green Time: {signalOptimization.greenTime}s
                    </label>
                    <Progress value={(signalOptimization.greenTime / 60) * 100} className="h-2" />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">AI Red Time: {signalOptimization.redTime}s</label>
                    <Progress value={(signalOptimization.redTime / 30) * 100} className="h-2" />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">AI Features:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      Real-time ML predictions
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-200"></div>
                      Dynamic neural optimization
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse delay-400"></div>
                      Predictive traffic modeling
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse delay-600"></div>
                      Continuous learning algorithm
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Technical Details */}
          <Card>
            <CardHeader>
              <CardTitle>How AI Adaptive Traffic Lights Work</CardTitle>
              <CardDescription>Machine learning implementation and real-time benefits</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🧠</span>
                  </div>
                  <h4 className="font-medium mb-2">AI Data Processing</h4>
                  <p className="text-sm text-muted-foreground">
                    Neural networks analyze real-time sensor data, weather conditions, and historical patterns
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <h4 className="font-medium mb-2">Predictive Optimization</h4>
                  <p className="text-sm text-muted-foreground">
                    Machine learning models predict traffic flow and optimize signal timing in real-time
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📈</span>
                  </div>
                  <h4 className="font-medium mb-2">Continuous Learning</h4>
                  <p className="text-sm text-muted-foreground">
                    AI models continuously improve accuracy through reinforcement learning and feedback loops
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
