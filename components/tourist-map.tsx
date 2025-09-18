"use client"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin } from "lucide-react"

// Mock tourist location data
const mockTouristClusters = [
  { id: 1, location: "Tawang Monastery", count: 45, risk: "low", lat: 27.5851, lng: 91.8589 },
  { id: 2, location: "Bomdila Pass", count: 23, risk: "medium", lat: 27.2431, lng: 92.4086 },
  { id: 3, location: "Sela Pass", count: 12, risk: "high", lat: 27.5851, lng: 91.8589 },
  { id: 4, location: "Dirang Valley", count: 67, risk: "low", lat: 27.3521, lng: 92.2208 },
  { id: 5, location: "Bumla Pass", count: 8, risk: "high", lat: 27.5851, lng: 91.8589 },
]

// Add a list of Indian cities with their coordinates
const indianCities = [
  { name: "Delhi", lat: 28.6139, lng: 77.2090 },
  { name: "Mumbai", lat: 19.0760, lng: 72.8777 },
  { name: "Kolkata", lat: 22.5726, lng: 88.3639 },
  { name: "Chennai", lat: 13.0827, lng: 80.2707 },
  { name: "Bangalore", lat: 12.9716, lng: 77.5946 },
  { name: "Guwahati", lat: 26.1445, lng: 91.7362 },
  { name: "Shillong", lat: 25.5788, lng: 91.8933 },
  { name: "Itanagar", lat: 27.0844, lng: 93.6053 },
  // Add more cities as needed
]

// Add mock risk zones with reasons and types
const mockRiskZones = [
  {
    id: 1,
    name: "Border Area Alpha",
    type: "critical",
    reason: "Proximity to international border, military activity",
    score: 92,
    coords: { top: "18%", left: "70%", width: "14%", height: "18%" },
  },
  {
    id: 2,
    name: "Weather Alert Zone",
    type: "high",
    reason: "Heavy rainfall and landslide risk",
    score: 75,
    coords: { top: "40%", left: "30%", width: "18%", height: "14%" },
  },
  {
    id: 3,
    name: "Landslide Prone Area",
    type: "medium",
    reason: "Frequent landslides during monsoon",
    score: 55,
    coords: { top: "60%", left: "60%", width: "12%", height: "12%" },
  },
  {
    id: 4,
    name: "Black Zone (Restricted)",
    type: "black",
    reason: "Entry strictly prohibited due to security reasons",
    score: 100,
    coords: { top: "30%", left: "55%", width: "10%", height: "16%" },
  },
]

// Helper function to check for overlap between two zones
const doZonesOverlap = (zone1: any, zone2: any, margin = 2) => {
  const rect1 = {
    left: parseFloat(zone1.coords.left),
    top: parseFloat(zone1.coords.top),
    width: parseFloat(zone1.coords.width),
    height: parseFloat(zone1.coords.height),
  }
  const rect2 = {
    left: parseFloat(zone2.coords.left),
    top: parseFloat(zone2.coords.top),
    width: parseFloat(zone2.coords.width),
    height: parseFloat(zone2.coords.height),
  }

  return (
    rect1.left < rect2.left + rect2.width + margin &&
    rect1.left + rect1.width + margin > rect2.left &&
    rect1.top < rect2.top + rect2.height + margin &&
    rect1.top + rect1.height + margin > rect2.top
  )
}

interface HighlightedLocation {
  lat: number
  lng: number
  label: string
}

interface TouristMapProps {
  highlightedLocation: HighlightedLocation | null
  onHighlightClear: () => void
}

export function TouristMap({ highlightedLocation, onHighlightClear }: TouristMapProps) {
  const [selectedCluster, setSelectedCluster] = useState<number | null>(null)
  const [selectedCity, setSelectedCity] = useState<string>("")
  const [hoveredZone, setHoveredZone] = useState<number | null>(null)
  const [dynamicRiskZones, setDynamicRiskZones] = useState<any[]>([])
  const [mapParams, setMapParams] = useState({ query: "26.1445,91.7362", zoom: 9 })

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "critical":
        return "bg-red-600"
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-orange-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getRiskBadgeVariant = (risk: string) => {
    switch (risk) {
      case "critical":
      case "high":
        return "destructive"
      case "medium":
        return "secondary"
      case "low":
        return "default"
      default:
        return "outline"
    }
  }

  // Find selected city object using useMemo
  const cityObj = useMemo(() => indianCities.find((city) => city.name === selectedCity), [selectedCity])

  useEffect(() => {
    if (highlightedLocation) {
      setMapParams({
        query: `${highlightedLocation.lat},${highlightedLocation.lng}`,
        zoom: 14,
      })
      setSelectedCity("") // Deselect city to avoid confusion
    }
  }, [highlightedLocation])

  useEffect(() => {
    if (cityObj) {
      setMapParams({ query: `${cityObj.lat},${cityObj.lng}`, zoom: 12 })
      onHighlightClear() // Clear highlight when a city is selected
    } else if (!highlightedLocation) {
      // Default to Guwahati if no city and no highlight
      setMapParams({ query: "26.1445,91.7362", zoom: 9 })
    }
  }, [cityObj, onHighlightClear, highlightedLocation])

  // Generate dynamic zones when city changes
  useEffect(() => {
    if (cityObj) {
      const placedZones: any[] = []
      mockRiskZones.forEach((zone) => {
        let newZone
        let overlaps
        let retries = 0
        const maxRetries = 50 // Prevent infinite loops

        do {
          newZone = {
            ...zone,
            coords: {
              top: `${Math.random() * 75}%`,
              left: `${Math.random() * 75}%`,
              width: `${10 + Math.random() * 15}%`,
              height: `${10 + Math.random() * 15}%`,
            },
            borderRadius: `${Math.floor(Math.random() * 50) + 25}% ${
              Math.floor(Math.random() * 50) + 25
            }% ${Math.floor(Math.random() * 50) + 25}% ${Math.floor(Math.random() * 50) + 25}% / ${
              Math.floor(Math.random() * 50) + 25
            }% ${Math.floor(Math.random() * 50) + 25}% ${Math.floor(Math.random() * 50) + 25}% ${
              Math.floor(Math.random() * 50) + 25
            }%`,
          }
          overlaps = placedZones.some((placedZone) => doZonesOverlap(newZone, placedZone))
          retries++
        } while (overlaps && retries < maxRetries)

        placedZones.push(newZone)
      })

      setDynamicRiskZones(placedZones)
    } else {
      setDynamicRiskZones([])
    }
  }, [cityObj])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Map Visualization */}
      <Card className="lg:col-span-2 flex flex-col">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Live Tourist Distribution Map
          </CardTitle>
          <CardDescription>Real-time tourist clusters and risk zones across Northeast region</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex flex-col">
          {/* City Selector */}
          <div className="mb-4 flex items-center gap-3">
            <label htmlFor="city-select" className="font-medium text-sm">Select City:</label>
            <select
              id="city-select"
              className="border rounded px-2 py-1 text-sm"
              value={selectedCity}
              onChange={e => setSelectedCity(e.target.value)}
            >
              <option value="">-- Choose a city --</option>
              {indianCities.map(city => (
                <option key={city.name} value={city.name}>{city.name}</option>
              ))}
            </select>
          </div>

          {/* Show Google Map if city is selected */}
          {mapParams.query ? (
            <div className="relative rounded-lg overflow-hidden border flex-grow">
              <iframe
                title={`Google Map of ${selectedCity || highlightedLocation?.label || "Northeast"}`}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 500 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${mapParams.query}&z=${mapParams.zoom}&output=embed`}
              />
              {/* Overlay risk zones */}
              <div className="absolute inset-0 pointer-events-none">
                {dynamicRiskZones.map((zone) => (
                  <div
                    key={zone.id}
                    className={`
                      absolute border-2
                      ${zone.type === "critical" ? "border-red-700 bg-red-500/20" : ""}
                      ${zone.type === "high" ? "border-orange-500 bg-orange-400/20" : ""}
                      ${zone.type === "medium" ? "border-yellow-500 bg-yellow-300/20" : ""}
                      ${zone.type === "black" ? "border-black bg-black/60" : ""}
                      transition-all
                      ${hoveredZone === zone.id ? "z-20 scale-105 shadow-2xl" : "z-10"}
                    `}
                    style={{
                      top: zone.coords.top,
                      left: zone.coords.left,
                      width: zone.coords.width,
                      height: zone.coords.height,
                      borderRadius: zone.borderRadius,
                      pointerEvents: "auto",
                    }}
                    onMouseEnter={() => setHoveredZone(zone.id)}
                    onMouseLeave={() => setHoveredZone(null)}
                  >
                    {/* Show tooltip on hover */}
                    {hoveredZone === zone.id && (
                      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-full bg-white dark:bg-gray-900 border rounded-lg shadow-lg px-4 py-3 min-w-[220px] z-30">
                        <div className="font-semibold mb-1">{zone.name}</div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`font-bold text-lg ${
                            zone.type === "black"
                              ? "text-black"
                              : zone.score < 33
                              ? "text-green-600"
                              : zone.score < 66
                              ? "text-orange-500"
                              : "text-red-600"
                          }`}>
                            {zone.score}
                          </span>
                          <Badge variant={getRiskBadgeVariant(zone.type)} className="text-xs">
                            {zone.type.charAt(0).toUpperCase() + zone.type.slice(1)} Risk
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{zone.reason}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-80 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-500 dark:text-gray-400">
              <p>Select a city to view its map and risk assessment.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tourist Clusters and Heat Zones */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Tourist Clusters</CardTitle>
            <CardDescription>Current tourist concentrations and their risk levels</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockTouristClusters.map((cluster) => (
                <div
                  key={cluster.id}
                  className={`
                    p-3 rounded-lg border cursor-pointer
                    ${selectedCluster === cluster.id ? "border-blue-500 bg-blue-50 dark:bg-blue-900/50" : "border-gray-200 dark:border-gray-700"}
                    hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/50
                    transition
                  `}
                  onClick={() => setSelectedCluster(cluster.id)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{cluster.location}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{cluster.count} tourists</p>
                    </div>
                    <Badge variant={getRiskBadgeVariant(cluster.risk)} className="text-xs">
                      {cluster.risk.charAt(0).toUpperCase() + cluster.risk.slice(1)} Risk
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tourist Heat Zones</CardTitle>
            <CardDescription>Areas with significant tourist activity and associated risks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockRiskZones.map((zone) => (
                <div key={zone.id} className="p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{zone.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{zone.score} risk score</p>
                    </div>
                    <Badge variant={getRiskBadgeVariant(zone.type)} className="text-xs">
                      {zone.type.charAt(0).toUpperCase() + zone.type.slice(1)} Risk
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}