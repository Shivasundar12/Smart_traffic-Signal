"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

export default function AnalyticsPage() {
  const [trafficData, setTrafficData] = useState([
    { time: "00:00", vehicles: 45, pedestrians: 12 },
    { time: "06:00", vehicles: 120, pedestrians: 35 },
    { time: "12:00", vehicles: 200, pedestrians: 80 },
    { time: "18:00", vehicles: 180, pedestrians: 65 },
    { time: "24:00", vehicles: 60, pedestrians: 20 },
  ])

  const [liveMetrics, setLiveMetrics] = useState({
    currentVehicles: 145,
    currentPedestrians: 23,
    avgWaitTime: 28,
    efficiency: 87,
  })

  const pieData = [
    { name: "Cars", value: 65, color: "#8884d8" },
    { name: "Trucks", value: 20, color: "#82ca9d" },
    { name: "Buses", value: 10, color: "#ffc658" },
    { name: "Motorcycles", value: 5, color: "#ff7300" },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMetrics((prev) => ({
        currentVehicles: Math.max(50, Math.min(250, prev.currentVehicles + (Math.random() - 0.5) * 20)),
        currentPedestrians: Math.max(5, Math.min(100, prev.currentPedestrians + (Math.random() - 0.5) * 8)),
        avgWaitTime: Math.max(15, Math.min(45, prev.avgWaitTime + (Math.random() - 0.5) * 5)),
        efficiency: Math.max(70, Math.min(98, prev.efficiency + (Math.random() - 0.5) * 3)),
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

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
              📊 Real-Time Analytics
            </Badge>
            <h1 className="text-4xl font-bold text-foreground mb-4">Traffic Analytics Dashboard</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Comprehensive real-time monitoring and analytics for intelligent traffic management.
            </p>
          </div>

          {/* Live Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Current Vehicles</p>
                    <p className="text-2xl font-bold text-blue-600">{Math.round(liveMetrics.currentVehicles)}</p>
                  </div>
                  <div className="text-3xl">🚗</div>
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  <span className="text-green-600">↗ +12%</span> from last hour
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pedestrians</p>
                    <p className="text-2xl font-bold text-green-600">{Math.round(liveMetrics.currentPedestrians)}</p>
                  </div>
                  <div className="text-3xl">🚶‍♂️</div>
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  <span className="text-green-600">↗ +8%</span> from last hour
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Wait Time</p>
                    <p className="text-2xl font-bold text-orange-600">{Math.round(liveMetrics.avgWaitTime)}s</p>
                  </div>
                  <div className="text-3xl">⏱️</div>
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  <span className="text-red-600">↘ -15%</span> from last hour
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Efficiency</p>
                    <p className="text-2xl font-bold text-purple-600">{Math.round(liveMetrics.efficiency)}%</p>
                  </div>
                  <div className="text-3xl">⚡</div>
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  <span className="text-green-600">↗ +5%</span> from last hour
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Traffic Flow Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">📈</span>
                  Traffic Flow Trends
                </CardTitle>
                <CardDescription>24-hour vehicle and pedestrian traffic patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={trafficData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="vehicles" stroke="#8884d8" strokeWidth={2} />
                    <Line type="monotone" dataKey="pedestrians" stroke="#82ca9d" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-6 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span>Vehicles</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>Pedestrians</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Vehicle Type Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🥧</span>
                  Vehicle Type Distribution
                </CardTitle>
                <CardDescription>Current traffic composition</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Signal Performance */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">🚦</span>
                Signal Performance Analytics
              </CardTitle>
              <CardDescription>Intersection efficiency and optimization metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Optimization Metrics</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Signal Efficiency</span>
                      <span className="font-medium">94%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="h-2 bg-green-500 rounded-full" style={{ width: "94%" }}></div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm">Queue Reduction</span>
                      <span className="font-medium">78%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="h-2 bg-blue-500 rounded-full" style={{ width: "78%" }}></div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm">Throughput Increase</span>
                      <span className="font-medium">85%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="h-2 bg-purple-500 rounded-full" style={{ width: "85%" }}></div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Safety Metrics</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="text-lg font-bold text-green-600">-42%</div>
                      <div className="text-sm text-green-700">Accident Reduction</div>
                    </div>
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="text-lg font-bold text-blue-600">+65%</div>
                      <div className="text-sm text-blue-700">Pedestrian Safety</div>
                    </div>
                    <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="text-lg font-bold text-purple-600">99.8%</div>
                      <div className="text-sm text-purple-700">System Uptime</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Environmental Impact</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <div className="text-lg font-bold text-orange-600">-28%</div>
                      <div className="text-sm text-orange-700">CO2 Emissions</div>
                    </div>
                    <div className="p-3 bg-teal-50 border border-teal-200 rounded-lg">
                      <div className="text-lg font-bold text-teal-600">-35%</div>
                      <div className="text-sm text-teal-700">Fuel Consumption</div>
                    </div>
                    <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-lg">
                      <div className="text-lg font-bold text-indigo-600">+22%</div>
                      <div className="text-sm text-indigo-700">Air Quality Index</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Real-time Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">🔔</span>
                Real-time System Alerts
              </CardTitle>
              <CardDescription>Live monitoring and notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <div className="flex-1">
                    <div className="font-medium text-green-800">System Operating Normally</div>
                    <div className="text-sm text-green-600">All intersections functioning optimally</div>
                  </div>
                  <div className="text-xs text-green-600">2 min ago</div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div className="flex-1">
                    <div className="font-medium text-blue-800">Traffic Pattern Detected</div>
                    <div className="text-sm text-blue-600">Rush hour optimization activated on Main St</div>
                  </div>
                  <div className="text-xs text-blue-600">5 min ago</div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <div className="flex-1">
                    <div className="font-medium text-yellow-800">Weather Adjustment</div>
                    <div className="text-sm text-yellow-600">Signal timing adjusted for light rain conditions</div>
                  </div>
                  <div className="text-xs text-yellow-600">12 min ago</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
