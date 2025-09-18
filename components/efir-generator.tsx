"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { FileText, Download, Send, Calendar, MapPin, User } from "lucide-react"

// Mock E-FIR data
const mockEFIRs = [
  {
    id: "EFIR001",
    type: "Missing Person",
    touristName: "Sarah Johnson",
    touristId: "TID002",
    reportedBy: "Officer Raj Kumar",
    dateReported: "2024-01-20",
    location: "Bomdila Pass",
    status: "Active",
    priority: "High",
  },
  {
    id: "EFIR002",
    type: "Theft",
    touristName: "Mike Chen",
    touristId: "TID005",
    reportedBy: "Officer Priya Sharma",
    dateReported: "2024-01-19",
    location: "Tawang Market",
    status: "Under Investigation",
    priority: "Medium",
  },
]

export function EFIRGenerator() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [selectedEFIR, setSelectedEFIR] = useState<any>(null)
  const [newEFIR, setNewEFIR] = useState({
    type: "",
    touristName: "",
    touristId: "",
    location: "",
    incidentDate: "",
    incidentTime: "",
    description: "",
    witnesses: "",
    evidenceDescription: "",
    reportingOfficer: "",
    priority: "",
  })

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "destructive"
      case "Medium":
        return "secondary"
      case "Low":
        return "default"
      default:
        return "outline"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "destructive"
      case "Under Investigation":
        return "secondary"
      case "Resolved":
        return "default"
      case "Closed":
        return "outline"
      default:
        return "outline"
    }
  }

  const handleCreateEFIR = () => {
    // In a real app, this would send to backend and generate PDF
    console.log("Creating E-FIR:", newEFIR)
    setShowCreateForm(false)
    setNewEFIR({
      type: "",
      touristName: "",
      touristId: "",
      location: "",
      incidentDate: "",
      incidentTime: "",
      description: "",
      witnesses: "",
      evidenceDescription: "",
      reportingOfficer: "",
      priority: "",
    })
  }

  const generateEFIRReport = (efir: any) => {
    // In a real app, this would generate and download PDF
    console.log("Generating E-FIR report for:", efir.id)
  }

  return (
    <div className="space-y-6">
      {/* E-FIR Controls */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Electronic FIR Generation System
              </CardTitle>
              <CardDescription>Automated E-FIR generation for missing persons and incidents</CardDescription>
            </div>
            <Button onClick={() => setShowCreateForm(!showCreateForm)}>
              <FileText className="w-4 h-4 mr-2" />
              Create E-FIR
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Create E-FIR Form */}
      {showCreateForm && (
        <Card>
          <CardHeader>
            <CardTitle>Create New E-FIR</CardTitle>
            <CardDescription>Generate electronic First Information Report</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="efir-type">Incident Type *</Label>
                <Select value={newEFIR.type} onValueChange={(value) => setNewEFIR({ ...newEFIR, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select incident type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Missing Person">Missing Person</SelectItem>
                    <SelectItem value="Theft">Theft</SelectItem>
                    <SelectItem value="Assault">Assault</SelectItem>
                    <SelectItem value="Fraud">Fraud</SelectItem>
                    <SelectItem value="Accident">Accident</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="priority">Priority Level *</Label>
                <Select value={newEFIR.priority} onValueChange={(value) => setNewEFIR({ ...newEFIR, priority: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="tourist-name">Tourist Name *</Label>
                <Input
                  id="tourist-name"
                  placeholder="Enter tourist name"
                  value={newEFIR.touristName}
                  onChange={(e) => setNewEFIR({ ...newEFIR, touristName: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="tourist-id">Tourist ID</Label>
                <Input
                  id="tourist-id"
                  placeholder="Enter tourist ID if available"
                  value={newEFIR.touristId}
                  onChange={(e) => setNewEFIR({ ...newEFIR, touristId: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="location">Incident Location *</Label>
                <Input
                  id="location"
                  placeholder="Enter location"
                  value={newEFIR.location}
                  onChange={(e) => setNewEFIR({ ...newEFIR, location: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="incident-date">Incident Date *</Label>
                <Input
                  id="incident-date"
                  type="date"
                  value={newEFIR.incidentDate}
                  onChange={(e) => setNewEFIR({ ...newEFIR, incidentDate: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="incident-time">Incident Time</Label>
                <Input
                  id="incident-time"
                  type="time"
                  value={newEFIR.incidentTime}
                  onChange={(e) => setNewEFIR({ ...newEFIR, incidentTime: e.target.value })}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="description">Incident Description *</Label>
              <Textarea
                id="description"
                placeholder="Provide detailed description of the incident..."
                value={newEFIR.description}
                onChange={(e) => setNewEFIR({ ...newEFIR, description: e.target.value })}
                rows={4}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="witnesses">Witnesses</Label>
                <Textarea
                  id="witnesses"
                  placeholder="List any witnesses with contact details..."
                  value={newEFIR.witnesses}
                  onChange={(e) => setNewEFIR({ ...newEFIR, witnesses: e.target.value })}
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="evidence">Evidence Description</Label>
                <Textarea
                  id="evidence"
                  placeholder="Describe any evidence collected..."
                  value={newEFIR.evidenceDescription}
                  onChange={(e) => setNewEFIR({ ...newEFIR, evidenceDescription: e.target.value })}
                  rows={3}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="reporting-officer">Reporting Officer *</Label>
              <Input
                id="reporting-officer"
                placeholder="Enter reporting officer name and badge number"
                value={newEFIR.reportingOfficer}
                onChange={(e) => setNewEFIR({ ...newEFIR, reportingOfficer: e.target.value })}
              />
            </div>

            <div className="flex items-center gap-2 pt-4">
              <Button onClick={handleCreateEFIR}>Generate E-FIR</Button>
              <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Existing E-FIRs */}
      <Card>
        <CardHeader>
          <CardTitle>Generated E-FIRs ({mockEFIRs.length})</CardTitle>
          <CardDescription>Previously generated electronic FIR reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockEFIRs.map((efir) => (
              <div
                key={efir.id}
                className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center text-white">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold">{efir.id}</h3>
                        <Badge variant="outline" className="text-xs">
                          {efir.type}
                        </Badge>
                        <Badge variant={getPriorityColor(efir.priority)} className="text-xs">
                          {efir.priority}
                        </Badge>
                        <Badge variant={getStatusColor(efir.status)} className="text-xs">
                          {efir.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {efir.touristName} ({efir.touristId})
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {efir.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {efir.dateReported}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Reported by: {efir.reportedBy}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => generateEFIRReport(efir)}>
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                    <Button variant="outline" size="sm">
                      <Send className="w-4 h-4 mr-1" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
