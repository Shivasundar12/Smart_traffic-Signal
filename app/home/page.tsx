import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Smart Traffic AI Dashboard</h1>
          <p className="text-lg text-muted-foreground">
            Welcome to the Smart Traffic AI control center. This is where the full application would be implemented.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">🚦 Traffic Control</CardTitle>
              <CardDescription>Manage adaptive traffic signals</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Real-time traffic signal optimization and control interface.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">📊 Analytics</CardTitle>
              <CardDescription>View traffic performance metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Comprehensive analytics and reporting dashboard.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">🌱 Emissions</CardTitle>
              <CardDescription>Monitor environmental impact</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Track CO2 reduction and air quality improvements.</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Button variant="outline" asChild>
            <Link href="/">← Back to Landing Page</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
