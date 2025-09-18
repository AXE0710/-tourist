"use client"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AlertTriangle, Users, MapPin, Shield, FileText, Search } from "lucide-react"
import { TouristMap } from "@/components/tourist-map"
import { AlertsPanel } from "@/components/alerts-panel"
import { TouristRegistry } from "@/components/tourist-registry"
import { EFIRGenerator } from "@/components/efir-generator"
import { DigitalIDVerification } from "@/components/digital-id-verification"

// Shared interfaces
interface Alert {
  id: number
  type: string
  tourist?: string
  location: string
  time: string
  severity: string
  description?: string
  status?: string
  lat?: number
  lng?: number
}

// Mock data for demonstration
const mockStats = {
  totalTourists: 1247,
  activeAlerts: 3,
  highRiskZones: 5,
  registeredToday: 89,
}

const mockAlerts: Alert[] = [
  {
    id: 1,
    type: "missing",
    tourist: "John Smith",
    location: "Tawang Valley",
    time: "2 hours ago",
    severity: "high",
    lat: 27.587,
    lng: 91.8589,
  },
  {
    id: 2,
    type: "weather",
    location: "Bomdila Pass",
    time: "30 minutes ago",
    severity: "medium",
    lat: 27.2431,
    lng: 92.4086,
  },
  {
    id: 3,
    type: "restricted",
    tourist: "Sarah Johnson",
    location: "Border Area 7",
    time: "1 hour ago",
    severity: "high",
    lat: 27.7,
    lng: 91.9,
  },
]

interface HighlightedLocation {
  lat: number
  lng: number
  label: string
}

export default function TourismDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("map")
  const [highlightedLocation, setHighlightedLocation] = useState<HighlightedLocation | null>(null)

  const handleViewOnMap = useCallback((alert: Alert) => {
    if (alert.lat && alert.lng) {
      setHighlightedLocation({ lat: alert.lat, lng: alert.lng, label: alert.location })
      setActiveTab("map")
    }
  }, [])

  const handleHighlightClear = useCallback(() => {
    setHighlightedLocation(null)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-blue-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Tourism Safety Command</h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">Northeast Region Monitoring System</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search tourists, locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-80"
                />
              </div>
              <Badge variant="destructive" className="animate-pulse">
                {mockStats.activeAlerts} Active Alerts
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Total Tourists</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span className="text-2xl font-bold">{mockStats.totalTourists.toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white border-0">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Active Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                <span className="text-2xl font-bold">{mockStats.activeAlerts}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-90">High Risk Zones</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span className="text-2xl font-bold">{mockStats.highRiskZones}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Registered Today</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                <span className="text-2xl font-bold">{mockStats.registeredToday}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
            {/* <TabsTrigger value="overview">Overview</TabsTrigger> */}
            <TabsTrigger value="map">Live Map</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
            <TabsTrigger value="registry">Tourist Registry</TabsTrigger>
            <TabsTrigger value="efir">E-FIR</TabsTrigger>
            <TabsTrigger value="verification">ID Verification</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Alerts</CardTitle>
                  <CardDescription>Latest security and safety alerts</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockAlerts.slice(0, 3).map((alert) => (
                      <div
                        key={alert.id}
                        className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              alert.severity === "high" ? "bg-red-500" : "bg-orange-500"
                            }`}
                          />
                          <div>
                            <p className="font-medium text-sm">{alert.tourist || alert.type}</p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">{alert.location}</p>
                          </div>
                        </div>
                        <span className="text-xs text-gray-500">{alert.time}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Emergency response tools</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Create Emergency Alert
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <FileText className="w-4 h-4 mr-2" />
                    Generate E-FIR
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <Users className="w-4 h-4 mr-2" />
                    Register New Tourist
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <MapPin className="w-4 h-4 mr-2" />
                    Update Risk Zones
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="map">
            <TouristMap highlightedLocation={highlightedLocation} onHighlightClear={handleHighlightClear} />
          </TabsContent>

          <TabsContent value="alerts">
            <AlertsPanel alerts={mockAlerts} onViewOnMap={handleViewOnMap} />
          </TabsContent>

          <TabsContent value="registry">
            <TouristRegistry />
          </TabsContent>

          <TabsContent value="efir">
            <EFIRGenerator />
          </TabsContent>

          <TabsContent value="verification">
            <DigitalIDVerification />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
