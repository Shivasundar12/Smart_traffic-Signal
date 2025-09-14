"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"

export default function PedestrianSignalsPage() {
  const [volume, setVolume] = useState([75])
  const [ambientNoise, setAmbientNoise] = useState(45)
  const [isPlaying, setIsPlaying] = useState(false)
  const [walkSignal, setWalkSignal] = useState(false)
  const [language, setLanguage] = useState("English")
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [beepEnabled, setBeepEnabled] = useState(true)
  const [crossingTime, setCrossingTime] = useState(30)
  const [pedestrianCount, setPedestrianCount] = useState(0)
  const [accessibilityMode, setAccessibilityMode] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setAmbientNoise((prev) => Math.max(20, Math.min(80, prev + (Math.random() - 0.5) * 10)))
      setPedestrianCount((prev) => Math.max(0, Math.min(15, prev + (Math.random() - 0.5) * 2)))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const playAudioSignal = () => {
    setIsPlaying(true)
    setWalkSignal(true)
    setTimeout(() => {
      setIsPlaying(false)
      setWalkSignal(false)
    }, crossingTime * 100) // Simulate crossing time
  }

  const requestCrossing = () => {
    setIsPlaying(true)
    setTimeout(() => {
      playAudioSignal()
    }, 2000)
  }

  const adjustedVolume = Math.min(100, volume[0] + (ambientNoise > 60 ? 20 : 0))

  const languages = ["English", "Spanish", "French", "German", "Chinese"]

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
              🔊 Pedestrian Audible Beeps
            </Badge>
            <h1 className="text-4xl font-bold text-foreground mb-4">Accessible Audio Signals</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              ADA-compliant audio signals that automatically adjust to ambient noise levels for enhanced pedestrian
              safety.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Audio Signal Simulator */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🔊</span>
                  Audio Signal Control
                </CardTitle>
                <CardDescription>Interactive pedestrian crossing simulator</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 relative">
                    <div
                      className={`w-full h-full rounded-lg flex flex-col justify-center items-center transition-colors ${
                        walkSignal ? "bg-green-100 border-2 border-green-500" : "bg-red-100 border-2 border-red-500"
                      }`}
                    >
                      <div className="text-4xl mb-2">{walkSignal ? "🚶‍♂️" : "🛑"}</div>
                      <div className="text-sm font-medium">{walkSignal ? "WALK" : "DON'T WALK"}</div>
                      {walkSignal && (
                        <div className="text-xs text-muted-foreground mt-1">
                          {Math.ceil(crossingTime - (Date.now() % (crossingTime * 1000)) / 1000)}s remaining
                        </div>
                      )}
                    </div>
                  </div>

                  {isPlaying && (
                    <div className="text-center mb-4">
                      <div className="animate-pulse text-green-600 font-medium">🔊 Playing Audio Signal</div>
                      <div className="text-sm text-muted-foreground">
                        {voiceEnabled && `"Walk sign is on to cross Main Street" (${language})`}
                        {beepEnabled && !voiceEnabled && "♪ Beep... Beep... Beep..."}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Base Volume Level</label>
                    <Slider value={volume} onValueChange={setVolume} max={100} step={5} className="w-full" />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>Quiet</span>
                      <span>{volume[0]}%</span>
                      <span>Loud</span>
                    </div>
                  </div>

                  <div className="space-y-3 border-t pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Voice Announcements</span>
                      <Switch checked={voiceEnabled} onCheckedChange={setVoiceEnabled} />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Audio Beeps</span>
                      <Switch checked={beepEnabled} onCheckedChange={setBeepEnabled} />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Enhanced Accessibility</span>
                      <Switch checked={accessibilityMode} onCheckedChange={setAccessibilityMode} />
                    </div>

                    {voiceEnabled && (
                      <div>
                        <label className="text-sm font-medium mb-2 block">Language</label>
                        <select
                          value={language}
                          onChange={(e) => setLanguage(e.target.value)}
                          className="w-full p-2 border rounded-md bg-background"
                        >
                          {languages.map((lang) => (
                            <option key={lang} value={lang}>
                              {lang}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Button onClick={requestCrossing} variant="outline" disabled={isPlaying}>
                      Request Crossing
                    </Button>
                    <Button onClick={playAudioSignal} disabled={isPlaying}>
                      {isPlaying ? "Playing..." : "Test Audio"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Environmental Monitoring */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">📊</span>
                  Environmental Monitoring
                </CardTitle>
                <CardDescription>Real-time noise level adaptation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{Math.round(ambientNoise)}dB</div>
                    <div className="text-sm text-muted-foreground">Ambient Noise</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{adjustedVolume}%</div>
                    <div className="text-sm text-muted-foreground">Adjusted Volume</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">{Math.round(pedestrianCount)}</div>
                    <div className="text-sm text-muted-foreground">Waiting Pedestrians</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">{crossingTime}s</div>
                    <div className="text-sm text-muted-foreground">Crossing Time</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Noise Level</span>
                      <span className={ambientNoise > 60 ? "text-orange-600" : "text-green-600"}>
                        {ambientNoise > 60 ? "High" : "Normal"}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          ambientNoise > 60 ? "bg-orange-500" : "bg-green-500"
                        }`}
                        style={{ width: `${ambientNoise}%` }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Crossing Duration: {crossingTime}s</label>
                    <Slider
                      value={[crossingTime]}
                      onValueChange={(value) => setCrossingTime(value[0])}
                      min={15}
                      max={60}
                      step={5}
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium">Accessibility Features:</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        ADA compliant audio messages
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        Automatic volume adjustment
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        Multi-language support
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        Directional audio guidance
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Technical Implementation */}
          <Card>
            <CardHeader>
              <CardTitle>Accessibility Technology</CardTitle>
              <CardDescription>How our audio signals enhance pedestrian safety</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🎤</span>
                  </div>
                  <h4 className="font-medium mb-2">Sound Detection</h4>
                  <p className="text-sm text-muted-foreground">
                    Advanced microphones continuously monitor ambient noise levels
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🔧</span>
                  </div>
                  <h4 className="font-medium mb-2">Auto Adjustment</h4>
                  <p className="text-sm text-muted-foreground">
                    Volume automatically increases in noisy environments for clarity
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">♿</span>
                  </div>
                  <h4 className="font-medium mb-2">ADA Compliance</h4>
                  <p className="text-sm text-muted-foreground">
                    Meets all accessibility standards for visually impaired pedestrians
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
