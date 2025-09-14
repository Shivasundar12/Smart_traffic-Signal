"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts"

export default function EmissionsPage() {
  const [co2Reduction, setCo2Reduction] = useState(28)
  const [airQualityIndex, setAirQualityIndex] = useState(85)
  const [fuelSaved, setFuelSaved] = useState(1247)
  const [treesEquivalent, setTreesEquivalent] = useState(156)

  const emissionsData = [
    { month: "Jan", before: 450, after: 320 },
    { month: "Feb", before: 420, after: 295 },
    { month: "Mar", before: 480, after: 340 },
    { month: "Apr", before: 440, after: 310 },
    { month: "May", before: 460, after: 325 },
    { month: "Jun", before: 490, after: 350 },
  ]

  const airQualityData = [
    { time: "00:00", pm25: 35, no2: 28, co: 12 },
    { time: "06:00", pm25: 45, no2: 35, co: 18 },
    { time: "12:00", pm25: 55, no2: 42, co: 25 },
    { time: "18:00", pm25: 48, no2: 38, co: 20 },
    { time: "24:00", pm25: 32, no2: 25, co: 10 },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCo2Reduction((prev) => Math.max(20, Math.min(35, prev + (Math.random() - 0.5) * 2)))
      setAirQualityIndex((prev) => Math.max(75, Math.min(95, prev + (Math.random() - 0.5) * 3)))
      setFuelSaved((prev) => prev + Math.floor(Math.random() * 5))
      setTreesEquivalent((prev) => Math.floor(fuelSaved / 8))
    }, 5000)

    return () => clearInterval(interval)
  }, [fuelSaved])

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
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <Badge variant="secondary" className="mb-4">
              🌱 Emissions Dashboard
            </Badge>
            <h1 className="text-4xl font-bold text-foreground mb-4">Environmental Impact Monitor</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Track and reduce carbon emissions through intelligent traffic optimization and environmental monitoring.
            </p>
          </div>

          {/* Key Environmental Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">CO₂ Reduction</p>
                    <p className="text-2xl font-bold text-green-600">-{co2Reduction.toFixed(1)}%</p>
                  </div>
                  <div className="text-3xl">🌱</div>
                </div>
                <div className="mt-2">
                  <Progress value={co2Reduction} className="h-2" />
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  <span className="text-green-600">↗ Improving</span> monthly trend
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Air Quality Index</p>
                    <p className="text-2xl font-bold text-blue-600">{airQualityIndex.toFixed(0)}</p>
                  </div>
                  <div className="text-3xl">🌬️</div>
                </div>
                <div className="mt-2">
                  <Progress value={airQualityIndex} className="h-2" />
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  <span className="text-green-600">Good</span> air quality
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Fuel Saved</p>
                    <p className="text-2xl font-bold text-orange-600">{fuelSaved.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">gallons this month</p>
                  </div>
                  <div className="text-3xl">⛽</div>
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  <span className="text-green-600">↗ +12%</span> from last month
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Trees Equivalent</p>
                    <p className="text-2xl font-bold text-green-600">{treesEquivalent}</p>
                    <p className="text-xs text-muted-foreground">trees planted</p>
                  </div>
                  <div className="text-3xl">🌳</div>
                </div>
                <div className="mt-2 text-xs text-muted-foreground">Carbon offset equivalent</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Emissions Reduction Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">📉</span>
                  CO₂ Emissions Reduction
                </CardTitle>
                <CardDescription>Before vs After Smart Traffic AI implementation</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={emissionsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip
                      formatter={(value, name) => [`${value} tons`, name === "before" ? "Before AI" : "After AI"]}
                    />
                    <Line type="monotone" dataKey="before" stroke="#ff7300" strokeWidth={2} strokeDasharray="5 5" />
                    <Line type="monotone" dataKey="after" stroke="#82ca9d" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-6 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-1 bg-orange-500 rounded-full"></div>
                    <span>Before AI (dashed)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>After AI</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Air Quality Monitoring */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🌬️</span>
                  Air Quality Monitoring
                </CardTitle>
                <CardDescription>Real-time pollutant levels throughout the day</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={airQualityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [`${value} μg/m³`, name.toUpperCase()]} />
                    <Area
                      type="monotone"
                      dataKey="pm25"
                      stackId="1"
                      stroke="#8884d8"
                      fill="#8884d8"
                      fillOpacity={0.6}
                    />
                    <Area type="monotone" dataKey="no2" stackId="1" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="co" stackId="1" stroke="#ffc658" fill="#ffc658" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-4 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span>PM2.5</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>NO₂</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span>CO</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Environmental Impact Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Traffic Optimization Impact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Idle Time Reduction</span>
                  <span className="font-medium text-green-600">-42%</span>
                </div>
                <Progress value={42} className="h-2" />

                <div className="flex justify-between items-center">
                  <span className="text-sm">Stop-and-Go Reduction</span>
                  <span className="font-medium text-blue-600">-38%</span>
                </div>
                <Progress value={38} className="h-2" />

                <div className="flex justify-between items-center">
                  <span className="text-sm">Average Speed Increase</span>
                  <span className="font-medium text-purple-600">+25%</span>
                </div>
                <Progress value={25} className="h-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Emission Sources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Vehicle Idling</span>
                    <span className="text-sm font-medium">45%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="h-2 bg-red-500 rounded-full" style={{ width: "45%" }}></div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm">Acceleration/Deceleration</span>
                    <span className="text-sm font-medium">35%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="h-2 bg-orange-500 rounded-full" style={{ width: "35%" }}></div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm">Congestion</span>
                    <span className="text-sm font-medium">20%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="h-2 bg-yellow-500 rounded-full" style={{ width: "20%" }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Sustainability Goals</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="text-sm font-medium text-green-800">2024 Target</div>
                  <div className="text-lg font-bold text-green-600">-30% CO₂</div>
                  <div className="text-xs text-green-600">93% achieved</div>
                </div>

                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="text-sm font-medium text-blue-800">Air Quality Goal</div>
                  <div className="text-lg font-bold text-blue-600">AQI &lt; 50</div>
                  <div className="text-xs text-blue-600">On track</div>
                </div>

                <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                  <div className="text-sm font-medium text-purple-800">Fuel Savings</div>
                  <div className="text-lg font-bold text-purple-600">15,000 gal</div>
                  <div className="text-xs text-purple-600">Annual target</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Environmental Benefits */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">🌍</span>
                Environmental Benefits
              </CardTitle>
              <CardDescription>How Smart Traffic AI contributes to a cleaner environment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🚗</span>
                  </div>
                  <h4 className="font-medium mb-2">Reduced Vehicle Emissions</h4>
                  <p className="text-sm text-muted-foreground">
                    Optimized traffic flow reduces idle time and stop-and-go patterns, cutting emissions by up to 30%
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🌬️</span>
                  </div>
                  <h4 className="font-medium mb-2">Improved Air Quality</h4>
                  <p className="text-sm text-muted-foreground">
                    Real-time monitoring and traffic optimization lead to measurable improvements in urban air quality
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <h4 className="font-medium mb-2">Energy Efficiency</h4>
                  <p className="text-sm text-muted-foreground">
                    Smart signal timing reduces fuel consumption and promotes more efficient transportation patterns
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
