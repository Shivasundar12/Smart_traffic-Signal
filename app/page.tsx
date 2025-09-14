import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CCTVLiveFeed } from "@/components/cctv-live-feed"
import { TrafficMap } from "@/components/traffic-map"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
              <span className="text-secondary-foreground font-bold text-sm">🚦</span>
            </div>
            <span className="font-bold text-xl text-foreground">Smart Traffic AI</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
              How it Works
            </Link>
            <Link href="#demo" className="text-muted-foreground hover:text-foreground transition-colors">
              Demo
            </Link>
            <Link href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/10"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-1 h-1 bg-primary rounded-full animate-ping"></div>
          <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-secondary rounded-full animate-pulse delay-1000"></div>
          <div className="absolute top-60 right-1/3 w-1 h-1 bg-primary rounded-full animate-ping delay-500"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left animate-fade-in-up">
              <Badge
                variant="secondary"
                className="mb-6 px-6 py-3 text-sm font-medium bg-secondary/20 border border-secondary/30"
              >
                🤖 AI-Powered Traffic Management • Live CCTV Analysis
              </Badge>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
                <span className="bg-gradient-to-r from-foreground via-primary to-secondary bg-clip-text text-transparent">
                  Smart Traffic AI
                </span>
              </h1>

              <div className="flex items-center justify-center lg:justify-start gap-2 mb-6">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-muted-foreground">Live CCTV Data</span>
                </div>
                <span className="text-muted-foreground">•</span>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-300"></div>
                  <span className="text-sm text-muted-foreground">AI Predictions</span>
                </div>
                <span className="text-muted-foreground">•</span>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse delay-700"></div>
                  <span className="text-sm text-muted-foreground">Real-time Analytics</span>
                </div>
              </div>

              <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-balance max-w-3xl mx-auto lg:mx-0 font-medium">
                Adaptive Signals, Safer Streets, Cleaner Air
              </p>
              <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0 text-pretty">
                Revolutionary traffic management system that uses machine learning to process live CCTV feeds, optimize
                signal timing, reduce emissions, and improve urban mobility with real-time AI analysis.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  asChild
                >
                  <Link href="/home">🚀 Launch Live Demo</Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="px-8 py-4 text-lg bg-transparent border-2 hover:bg-secondary/10 transition-all duration-300"
                >
                  📊 View Analytics
                </Button>
              </div>

              <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto lg:mx-0">
                <div className="text-center p-4 rounded-lg bg-card/50 border border-border/50">
                  <div className="text-2xl font-bold text-secondary">98.5%</div>
                  <div className="text-sm text-muted-foreground">AI Accuracy</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-card/50 border border-border/50">
                  <div className="text-2xl font-bold text-green-500">-40%</div>
                  <div className="text-sm text-muted-foreground">Wait Time</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-card/50 border border-border/50">
                  <div className="text-2xl font-bold text-blue-500">24/7</div>
                  <div className="text-sm text-muted-foreground">CCTV Monitor</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-card/50 border border-border/50">
                  <div className="text-2xl font-bold text-purple-500">Real-time</div>
                  <div className="text-sm text-muted-foreground">ML Analysis</div>
                </div>
              </div>
            </div>

            <div className="animate-fade-in-up delay-300">
              <TrafficMap />
            </div>
          </div>

          <div className="mt-16">
            <CCTVLiveFeed />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Intelligent Traffic Solutions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Advanced AI-powered features designed to transform urban traffic management and create more efficient,
              sustainable cities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Adaptive Traffic Lights */}
            <Link href="/features/adaptive-lights" className="block">
              <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
                <CardHeader>
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                    <span className="text-2xl">🚦</span>
                  </div>
                  <CardTitle className="text-xl">Adaptive Traffic Lights</CardTitle>
                  <CardDescription>
                    AI-powered signal optimization that responds to real-time traffic conditions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Real-time traffic flow analysis</li>
                    <li>• Dynamic signal timing adjustments</li>
                    <li>• Reduced wait times by up to 40%</li>
                  </ul>
                  <div className="mt-4 text-sm text-secondary font-medium">Click to explore →</div>
                </CardContent>
              </Card>
            </Link>

            {/* Pedestrian Audible Beeps */}
            <Link href="/features/pedestrian-signals" className="block">
              <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
                <CardHeader>
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                    <span className="text-2xl">🔊</span>
                  </div>
                  <CardTitle className="text-xl">Pedestrian Audible Beeps</CardTitle>
                  <CardDescription>Accessibility-focused audio signals for safer pedestrian crossings</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• ADA compliant audio signals</li>
                    <li>• Volume adjustment based on ambient noise</li>
                    <li>• Enhanced safety for visually impaired</li>
                  </ul>
                  <div className="mt-4 text-sm text-secondary font-medium">Click to explore →</div>
                </CardContent>
              </Card>
            </Link>

            {/* Emergency Vehicle Priority */}
            <Link href="/features/emergency-priority" className="block">
              <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
                <CardHeader>
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                    <span className="text-2xl">🚨</span>
                  </div>
                  <CardTitle className="text-xl">Emergency Vehicle Priority</CardTitle>
                  <CardDescription>
                    Automatic signal preemption for emergency vehicles and first responders
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• GPS-based vehicle detection</li>
                    <li>• Instant signal preemption</li>
                    <li>• Faster emergency response times</li>
                  </ul>
                  <div className="mt-4 text-sm text-secondary font-medium">Click to explore →</div>
                </CardContent>
              </Card>
            </Link>

            {/* Weather-Aware Timings */}
            <Link href="/features/weather-aware" className="block">
              <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
                <CardHeader>
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                    <span className="text-2xl">🌦️</span>
                  </div>
                  <CardTitle className="text-xl">Weather-Aware Timings</CardTitle>
                  <CardDescription>
                    Intelligent signal adjustments based on weather conditions and visibility
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Real-time weather integration</li>
                    <li>• Extended crossing times in rain/snow</li>
                    <li>• Improved safety in adverse conditions</li>
                  </ul>
                  <div className="mt-4 text-sm text-secondary font-medium">Click to explore →</div>
                </CardContent>
              </Card>
            </Link>

            {/* Real-Time Charts */}
            <Link href="/features/analytics" className="block">
              <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
                <CardHeader>
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                    <span className="text-2xl">📊</span>
                  </div>
                  <CardTitle className="text-xl">Real-Time Analytics</CardTitle>
                  <CardDescription>
                    Comprehensive dashboards with live traffic metrics and performance data
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Live traffic flow visualization</li>
                    <li>• Performance metrics tracking</li>
                    <li>• Predictive analytics insights</li>
                  </ul>
                  <div className="mt-4 text-sm text-secondary font-medium">Click to explore →</div>
                </CardContent>
              </Card>
            </Link>

            {/* Emissions Dashboard */}
            <Link href="/features/emissions" className="block">
              <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
                <CardHeader>
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                    <span className="text-2xl">🌱</span>
                  </div>
                  <CardTitle className="text-xl">Emissions Dashboard</CardTitle>
                  <CardDescription>
                    Environmental impact monitoring and carbon footprint reduction tracking
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• CO2 emissions monitoring</li>
                    <li>• Air quality improvements</li>
                    <li>• Sustainability reporting</li>
                  </ul>
                  <div className="mt-4 text-sm text-secondary font-medium">Click to explore →</div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Demo Preview Section */}
      <section id="demo" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">See Smart Traffic AI in Action</h2>
            <p className="text-lg text-muted-foreground mb-12 text-pretty">
              Experience the power of AI-driven traffic management through our interactive dashboard
            </p>

            <div className="relative rounded-xl overflow-hidden shadow-2xl bg-card border border-border/50">
              <div className="aspect-video bg-gradient-to-br from-muted via-card to-muted/50 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-4xl">📱</span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Interactive Dashboard Preview</h3>
                  <p className="text-muted-foreground mb-6">
                    Real-time traffic monitoring, signal control, and analytics
                  </p>
                  <Button className="bg-secondary hover:bg-secondary/90" asChild>
                    <Link href="/home">Launch Full Demo</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How Smart Traffic AI Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Three simple steps to revolutionize your city's traffic management system
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {/* Step 1 */}
              <div className="text-center relative">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 text-secondary-foreground font-bold text-xl">
                  1
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Poll Traffic Data</h3>
                <p className="text-muted-foreground text-pretty">
                  Advanced sensors and cameras continuously monitor traffic flow, pedestrian movement, and environmental
                  conditions in real-time.
                </p>
              </div>

              {/* Arrow 1 */}
              <div className="hidden md:block absolute top-8 left-1/3 transform -translate-x-1/2">
                <div className="w-8 h-8 text-secondary">→</div>
              </div>

              {/* Step 2 */}
              <div className="text-center relative">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 text-secondary-foreground font-bold text-xl">
                  2
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Smart Adjustments</h3>
                <p className="text-muted-foreground text-pretty">
                  AI algorithms analyze traffic patterns and automatically optimize signal timing to reduce congestion
                  and improve flow efficiency.
                </p>
              </div>

              {/* Arrow 2 */}
              <div className="hidden md:block absolute top-8 right-1/3 transform translate-x-1/2">
                <div className="w-8 h-8 text-secondary">→</div>
              </div>

              {/* Step 3 */}
              <div className="text-center relative">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 text-secondary-foreground font-bold text-xl">
                  3
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Live KPIs</h3>
                <p className="text-muted-foreground text-pretty">
                  Real-time dashboards display key performance indicators, environmental impact metrics, and system
                  optimization results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                  <span className="text-secondary-foreground font-bold text-sm">🚦</span>
                </div>
                <span className="font-bold text-xl">Smart Traffic AI</span>
              </div>
              <p className="text-primary-foreground/80 mb-6 text-pretty max-w-md">
                Transforming urban mobility through intelligent traffic management and sustainable city solutions.
              </p>
              <div className="flex space-x-4">
                <Button variant="secondary" size="sm">
                  GitHub Repo
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                >
                  Documentation
                </Button>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>
                  <Link href="#features" className="hover:text-primary-foreground transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#demo" className="hover:text-primary-foreground transition-colors">
                    Demo
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary-foreground transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary-foreground transition-colors">
                    API
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>
                  <Link href="#" className="hover:text-primary-foreground transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary-foreground transition-colors">
                    Docs
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary-foreground transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary-foreground transition-colors">
                    Help Center
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-primary-foreground/60">
            <p>&copy; 2024 Smart Traffic AI. All rights reserved. Built for smarter, safer cities.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
