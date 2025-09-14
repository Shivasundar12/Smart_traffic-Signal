"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"

export default function EmergencyPriorityPage() {
  const [emergencyActive, setEmergencyActive] = useState(false)
  const [vehicleType, setVehicleType] = useState("")
  const [responseTime, setResponseTime] = useState(0)
  const [signalStatus, setSignalStatus] = useState("Normal Operation")
  const [detectionRadius, setDetectionRadius] = useState(2.0)
  const [preemptionSpeed, setPreemptionSpeed] = useState(2.3)
  const [vehicleDistance, setVehicleDistance] = useState(0)
  const [emergencyQueue, setEmergencyQueue] = useState<string[]>([])
  const [systemEnabled, setSystemEnabled] = useState(true)
  const [alertsEnabled, setAlertsEnabled] = useState(true)
  const [emergencyHistory, setEmergencyHistory] = useState<Array<{ type: string; time: string; duration: number }>>([])

  useEffect(() => {
    if (emergencyActive && vehicleDistance > 0) {
      const interval = setInterval(() => {
        setVehicleDistance((prev) => Math.max(0, prev - 0.1))
      }, 100)
      return () => clearInterval(interval)
    }
  }, [emergencyActive, vehicleDistance])

  const simulateEmergency = (type: string) => {
    if (!systemEnabled) return

    setEmergencyActive(true)
    setVehicleType(type)
    setSignalStatus("Emergency Preemption Active")
    setResponseTime(0)
    setVehicleDistance(detectionRadius)

    setEmergencyQueue((prev) => [...prev, type])

    const interval = setInterval(() => {
      setResponseTime((prev) => prev + 0.1)
    }, 100)

    setTimeout(() => {
      clearInterval(interval)
      setEmergencyActive(false)
      setSignalStatus("Returning to Normal Operation")

      setEmergencyHistory((prev) =>
        [
          ...prev,
          {
            type: type,
            time: new Date().toLocaleTimeString(),
            duration: responseTime,
          },
        ].slice(-5),
      ) // Keep last 5 entries

      setEmergencyQueue((prev) => prev.filter((v) => v !== type))

      setTimeout(() => {
        setSignalStatus("Normal Operation")
        setVehicleType("")
        setResponseTime(0)
        setVehicleDistance(0)
      }, 2000)
    }, 5000)
  }

  const clearHistory = () => {
    setEmergencyHistory([])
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
              🚨 Emergency Vehicle Priority
            </Badge>
            <h1 className="text-4xl font-bold text-foreground mb-4">Emergency Response System</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Automatic signal preemption for emergency vehicles to ensure faster response times and save lives.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Emergency Simulation */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🚨</span>
                  Emergency Vehicle Simulator
                </CardTitle>
                <CardDescription>Test emergency vehicle priority system</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div
                    className={`w-32 h-32 mx-auto mb-4 rounded-lg flex flex-col justify-center items-center transition-all ${
                      emergencyActive ? "bg-red-100 border-2 border-red-500 animate-pulse" : "bg-muted/50"
                    }`}
                  >
                    <div className="text-4xl mb-2">{emergencyActive ? "🚨" : "🚦"}</div>
                    <div className="text-sm font-medium">{signalStatus}</div>
                    {emergencyActive && (
                      <div className="text-xs text-muted-foreground mt-1">
                        Distance: {vehicleDistance.toFixed(1)} miles
                      </div>
                    )}
                  </div>

                  {emergencyActive && (
                    <div className="text-center mb-4">
                      <div className="text-red-600 font-medium">{vehicleType} Detected</div>
                      <div className="text-sm text-muted-foreground">Response Time: {responseTime.toFixed(1)}s</div>
                      <div className="mt-2">
                        <Progress
                          value={((detectionRadius - vehicleDistance) / detectionRadius) * 100}
                          className="h-2"
                        />
                        <div className="text-xs text-muted-foreground mt-1">Vehicle Approaching</div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-3 border-t pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Emergency System</span>
                    <Switch checked={systemEnabled} onCheckedChange={setSystemEnabled} />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Audio Alerts</span>
                    <Switch checked={alertsEnabled} onCheckedChange={setAlertsEnabled} />
                  </div>

                  <div className="text-sm">
                    <span className="font-medium">Detection Radius: </span>
                    <span>{detectionRadius} miles</span>
                    <input
                      type="range"
                      min="0.5"
                      max="5"
                      step="0.1"
                      value={detectionRadius}
                      onChange={(e) => setDetectionRadius(Number.parseFloat(e.target.value))}
                      className="w-full mt-1"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    onClick={() => simulateEmergency("🚑 Ambulance")}
                    disabled={emergencyActive || !systemEnabled}
                    variant="destructive"
                    className="h-16"
                  >
                    <div className="text-center">
                      <div className="text-2xl">🚑</div>
                      <div className="text-xs">Ambulance</div>
                    </div>
                  </Button>
                  <Button
                    onClick={() => simulateEmergency("🚒 Fire Truck")}
                    disabled={emergencyActive || !systemEnabled}
                    variant="destructive"
                    className="h-16"
                  >
                    <div className="text-center">
                      <div className="text-2xl">🚒</div>
                      <div className="text-xs">Fire Truck</div>
                    </div>
                  </Button>
                  <Button
                    onClick={() => simulateEmergency("🚓 Police")}
                    disabled={emergencyActive || !systemEnabled}
                    variant="destructive"
                    className="h-16"
                  >
                    <div className="text-center">
                      <div className="text-2xl">🚓</div>
                      <div className="text-xs">Police</div>
                    </div>
                  </Button>
                  <Button
                    onClick={() => simulateEmergency("🚐 Emergency")}
                    disabled={emergencyActive || !systemEnabled}
                    variant="destructive"
                    className="h-16"
                  >
                    <div className="text-center">
                      <div className="text-2xl">🚐</div>
                      <div className="text-xs">Emergency</div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* System Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">📊</span>
                  Performance Metrics
                </CardTitle>
                <CardDescription>Emergency response improvements</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">-35%</div>
                    <div className="text-sm text-muted-foreground">Response Time</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">98%</div>
                    <div className="text-sm text-muted-foreground">Detection Rate</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">{preemptionSpeed}s</div>
                    <div className="text-sm text-muted-foreground">Avg Preemption</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">{emergencyQueue.length}</div>
                    <div className="text-sm text-muted-foreground">Active Queue</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Recent Emergency Responses:</h4>
                    <Button variant="outline" size="sm" onClick={clearHistory}>
                      Clear History
                    </Button>
                  </div>

                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {emergencyHistory.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No recent emergencies</p>
                    ) : (
                      emergencyHistory.map((emergency, index) => (
                        <div key={index} className="flex justify-between items-center text-sm p-2 bg-muted/30 rounded">
                          <span>{emergency.type}</span>
                          <span className="text-muted-foreground">{emergency.time}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">System Features:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      GPS-based vehicle detection
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      Instant signal preemption
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      Multi-vehicle coordination
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      Automatic restoration
                    </li>
                  </ul>
                </div>

                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-medium text-green-800 mb-2">Life-Saving Impact</h4>
                  <p className="text-sm text-green-700">
                    Every second saved can be the difference between life and death. Our system has helped reduce
                    emergency response times by an average of 35% across deployed intersections.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Technical Details */}
          <Card>
            <CardHeader>
              <CardTitle>Emergency Detection Technology</CardTitle>
              <CardDescription>How we detect and prioritize emergency vehicles</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📡</span>
                  </div>
                  <h4 className="font-medium mb-2">GPS Tracking</h4>
                  <p className="text-sm text-muted-foreground">
                    Real-time GPS monitoring of emergency vehicles within a {detectionRadius}-mile radius
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <h4 className="font-medium mb-2">Instant Preemption</h4>
                  <p className="text-sm text-muted-foreground">
                    Signals change within {preemptionSpeed} seconds of emergency vehicle detection
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🔄</span>
                  </div>
                  <h4 className="font-medium mb-2">Smart Recovery</h4>
                  <p className="text-sm text-muted-foreground">
                    Automatic return to optimal timing after emergency vehicle passes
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
