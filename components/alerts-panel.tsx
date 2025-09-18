"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { AlertTriangle, Clock, MapPin, User, Plus, Search, Send, FileText } from "lucide-react"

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

interface AlertsPanelProps {
  alerts: Alert[]
  onViewOnMap: (alert: Alert) => void
}

export function AlertsPanel({ alerts, onViewOnMap }: AlertsPanelProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [showCreateAlert, setShowCreateAlert] = useState(false)
  const [resolvingAlert, setResolvingAlert] = useState<Alert | null>(null)
  const [newAlert, setNewAlert] = useState({
    type: "",
    location: "",
    severity: "",
    description: "",
    tourist: "",
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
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

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "missing":
        return <User className="w-4 h-4" />
      case "weather":
        return <AlertTriangle className="w-4 h-4" />
      case "restricted":
        return <MapPin className="w-4 h-4" />
      default:
        return <AlertTriangle className="w-4 h-4" />
    }
  }

  const filteredAlerts = alerts.filter(
    (alert) =>
      alert.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (alert.tourist && alert.tourist.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const handleCreateAlert = () => {
    // In a real app, this would send to backend
    console.log("Creating alert:", newAlert)
    setShowCreateAlert(false)
    setNewAlert({ type: "", location: "", severity: "", description: "", tourist: "" })
  }

  return (
    <div className="space-y-6">
      {/* Alert Controls */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Alert Management System
              </CardTitle>
              <CardDescription>Monitor and manage security alerts across the region</CardDescription>
            </div>
            <Button onClick={() => setShowCreateAlert(!showCreateAlert)}>
              <Plus className="w-4 h-4 mr-2" />
              Create Alert
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search alerts by location or tourist name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severities</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Create Alert Form */}
      {showCreateAlert && (
        <Card>
          <CardHeader>
            <CardTitle>Create New Alert</CardTitle>
            <CardDescription>Report a new security or safety alert</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Alert Type</label>
                <Select value={newAlert.type} onValueChange={(value) => setNewAlert({ ...newAlert, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select alert type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="missing">Missing Person</SelectItem>
                    <SelectItem value="weather">Weather Alert</SelectItem>
                    <SelectItem value="restricted">Restricted Area</SelectItem>
                    <SelectItem value="medical">Medical Emergency</SelectItem>
                    <SelectItem value="security">Security Threat</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Severity</label>
                <Select
                  value={newAlert.severity}
                  onValueChange={(value) => setNewAlert({ ...newAlert, severity: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Location</label>
                <Input
                  placeholder="Enter location"
                  value={newAlert.location}
                  onChange={(e) => setNewAlert({ ...newAlert, location: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Tourist Name (if applicable)</label>
                <Input
                  placeholder="Enter tourist name"
                  value={newAlert.tourist}
                  onChange={(e) => setNewAlert({ ...newAlert, tourist: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Description</label>
              <Textarea
                placeholder="Provide detailed description of the alert..."
                value={newAlert.description}
                onChange={(e) => setNewAlert({ ...newAlert, description: e.target.value })}
                rows={3}
              />
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={handleCreateAlert}>Create Alert</Button>
              <Button variant="outline" onClick={() => setShowCreateAlert(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Active Alerts */}
      <Card>
        <CardHeader>
          <CardTitle>Active Alerts ({filteredAlerts.length})</CardTitle>
          <CardDescription>Current security and safety alerts requiring attention</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredAlerts.map((alert) => (
              <div
                key={alert.id}
                className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div
                      className={`p-2 rounded-lg ${
                        alert.severity === "high"
                          ? "bg-red-100 text-red-600 dark:bg-red-900/20"
                          : alert.severity === "medium"
                            ? "bg-orange-100 text-orange-600 dark:bg-orange-900/20"
                            : "bg-blue-100 text-blue-600 dark:bg-blue-900/20"
                      }`}
                    >
                      {getAlertIcon(alert.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-sm">
                          {alert.type === "missing"
                            ? `Missing: ${alert.tourist}`
                            : alert.type === "weather"
                              ? "Weather Alert"
                              : alert.type === "restricted"
                                ? `Restricted Area: ${alert.tourist}`
                                : alert.type}
                        </h3>
                        <Badge variant={getSeverityColor(alert.severity)} className="text-xs">
                          {alert.severity}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {alert.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {alert.time}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onViewOnMap(alert)}
                      disabled={!alert.lat || !alert.lng}
                    >
                      View Details
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setResolvingAlert(alert)}>
                      Resolve
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!resolvingAlert} onOpenChange={(open) => !open && setResolvingAlert(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Resolve Alert: {resolvingAlert?.tourist || resolvingAlert?.type}</DialogTitle>
            <DialogDescription>Take action for the alert at {resolvingAlert?.location}.</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4">
            <Button className="w-full justify-start" variant="outline">
              <Send className="w-4 h-4 mr-2" />
              Send Alert to Local Authority
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <FileText className="w-4 h-4 mr-2" />
              Generate E-FIR
            </Button>
          </div>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setResolvingAlert(null)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
