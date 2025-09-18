"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { User, Search, Plus, MapPin, Phone, Calendar, Shield, Eye, Edit } from "lucide-react"

// Mock tourist data
const mockTourists = [
  {
    id: "TID001",
    name: "John Smith",
    nationality: "USA",
    age: 32,
    phone: "+1-555-0123",
    email: "john.smith@email.com",
    checkInDate: "2024-01-15",
    checkOutDate: "2024-01-22",
    currentLocation: "Tawang Monastery",
    status: "active",
    riskLevel: "low",
    emergencyContact: "Jane Smith (+1-555-0124)",
    purpose: "Tourism",
    accommodation: "Hotel Tawang Heights",
  },
  {
    id: "TID002",
    name: "Sarah Johnson",
    nationality: "UK",
    age: 28,
    phone: "+44-20-7946-0958",
    email: "sarah.j@email.com",
    checkInDate: "2024-01-18",
    checkOutDate: "2024-01-25",
    currentLocation: "Bomdila Pass",
    status: "missing",
    riskLevel: "high",
    emergencyContact: "Mike Johnson (+44-20-7946-0959)",
    purpose: "Adventure Tourism",
    accommodation: "Bomdila Guest House",
  },
  {
    id: "TID003",
    name: "Raj Patel",
    nationality: "India",
    age: 45,
    phone: "+91-98765-43210",
    email: "raj.patel@email.com",
    checkInDate: "2024-01-20",
    checkOutDate: "2024-01-27",
    currentLocation: "Dirang Valley",
    status: "active",
    riskLevel: "low",
    emergencyContact: "Priya Patel (+91-98765-43211)",
    purpose: "Cultural Tourism",
    accommodation: "Dirang Resort",
  },
]

export function TouristRegistry() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedTourist, setSelectedTourist] = useState<any>(null)
  const [showRegistrationForm, setShowRegistrationForm] = useState(false)
  const [newTourist, setNewTourist] = useState({
    name: "",
    nationality: "",
    age: "",
    phone: "",
    email: "",
    checkInDate: "",
    checkOutDate: "",
    purpose: "",
    accommodation: "",
    emergencyContact: "",
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "default"
      case "missing":
        return "destructive"
      case "checked-out":
        return "secondary"
      default:
        return "outline"
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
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

  const filteredTourists = mockTourists.filter((tourist) => {
    const matchesSearch =
      tourist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tourist.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tourist.nationality.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || tourist.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleRegisterTourist = () => {
    // In a real app, this would send to backend
    console.log("Registering tourist:", newTourist)
    setShowRegistrationForm(false)
    setNewTourist({
      name: "",
      nationality: "",
      age: "",
      phone: "",
      email: "",
      checkInDate: "",
      checkOutDate: "",
      purpose: "",
      accommodation: "",
      emergencyContact: "",
    })
  }

  return (
    <div className="space-y-6">
      {/* Registry Controls */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Tourist Registry System
              </CardTitle>
              <CardDescription>Manage tourist registrations and digital identities</CardDescription>
            </div>
            <Button onClick={() => setShowRegistrationForm(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Register Tourist
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search by name, ID, or nationality..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="missing">Missing</SelectItem>
                <SelectItem value="checked-out">Checked Out</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Registration Form Dialog */}
      <Dialog open={showRegistrationForm} onOpenChange={setShowRegistrationForm}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Register New Tourist</DialogTitle>
            <DialogDescription>Complete tourist registration with digital ID verification</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  placeholder="Enter full name"
                  value={newTourist.name}
                  onChange={(e) => setNewTourist({ ...newTourist, name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="nationality">Nationality *</Label>
                <Select
                  value={newTourist.nationality}
                  onValueChange={(value) => setNewTourist({ ...newTourist, nationality: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select nationality" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="India">India</SelectItem>
                    <SelectItem value="USA">USA</SelectItem>
                    <SelectItem value="UK">UK</SelectItem>
                    <SelectItem value="Canada">Canada</SelectItem>
                    <SelectItem value="Australia">Australia</SelectItem>
                    <SelectItem value="Germany">Germany</SelectItem>
                    <SelectItem value="France">France</SelectItem>
                    <SelectItem value="Japan">Japan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="age">Age *</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="Enter age"
                  value={newTourist.age}
                  onChange={(e) => setNewTourist({ ...newTourist, age: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  placeholder="Enter phone number"
                  value={newTourist.phone}
                  onChange={(e) => setNewTourist({ ...newTourist, phone: e.target.value })}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter email address"
                value={newTourist.email}
                onChange={(e) => setNewTourist({ ...newTourist, email: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="checkin">Check-in Date *</Label>
                <Input
                  id="checkin"
                  type="date"
                  value={newTourist.checkInDate}
                  onChange={(e) => setNewTourist({ ...newTourist, checkInDate: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="checkout">Check-out Date *</Label>
                <Input
                  id="checkout"
                  type="date"
                  value={newTourist.checkOutDate}
                  onChange={(e) => setNewTourist({ ...newTourist, checkOutDate: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="purpose">Purpose of Visit *</Label>
                <Select
                  value={newTourist.purpose}
                  onValueChange={(value) => setNewTourist({ ...newTourist, purpose: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select purpose" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Tourism">Tourism</SelectItem>
                    <SelectItem value="Adventure Tourism">Adventure Tourism</SelectItem>
                    <SelectItem value="Cultural Tourism">Cultural Tourism</SelectItem>
                    <SelectItem value="Business">Business</SelectItem>
                    <SelectItem value="Research">Research</SelectItem>
                    <SelectItem value="Photography">Photography</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="accommodation">Accommodation *</Label>
                <Input
                  id="accommodation"
                  placeholder="Enter accommodation details"
                  value={newTourist.accommodation}
                  onChange={(e) => setNewTourist({ ...newTourist, accommodation: e.target.value })}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="emergency">Emergency Contact *</Label>
              <Input
                id="emergency"
                placeholder="Name and phone number"
                value={newTourist.emergencyContact}
                onChange={(e) => setNewTourist({ ...newTourist, emergencyContact: e.target.value })}
              />
            </div>

            <div className="flex items-center gap-2 pt-4">
              <Button onClick={handleRegisterTourist}>Register Tourist</Button>
              <Button variant="outline" onClick={() => setShowRegistrationForm(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Tourist List */}
      <Card>
        <CardHeader>
          <CardTitle>Registered Tourists ({filteredTourists.length})</CardTitle>
          <CardDescription>Current tourist registrations and their status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredTourists.map((tourist) => (
              <div
                key={tourist.id}
                className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
                      {tourist.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold">{tourist.name}</h3>
                        <Badge variant="outline" className="text-xs">
                          {tourist.id}
                        </Badge>
                        <Badge variant={getStatusColor(tourist.status)} className="text-xs">
                          {tourist.status}
                        </Badge>
                        <Badge variant={getRiskColor(tourist.riskLevel)} className="text-xs">
                          {tourist.riskLevel} risk
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {tourist.nationality}, Age {tourist.age}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {tourist.currentLocation}
                        </div>
                        <div className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {tourist.phone}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {tourist.checkInDate} to {tourist.checkOutDate}
                        </div>
                        <div className="flex items-center gap-1">
                          <Shield className="w-3 h-3" />
                          {tourist.purpose}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {tourist.accommodation}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Tourist Details - {tourist.name}</DialogTitle>
                          <DialogDescription>Complete tourist information and digital ID</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label className="text-sm font-medium">Tourist ID</Label>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{tourist.id}</p>
                            </div>
                            <div>
                              <Label className="text-sm font-medium">Status</Label>
                              <Badge variant={getStatusColor(tourist.status)} className="text-xs ml-2">
                                {tourist.status}
                              </Badge>
                            </div>
                            <div>
                              <Label className="text-sm font-medium">Email</Label>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{tourist.email}</p>
                            </div>
                            <div>
                              <Label className="text-sm font-medium">Emergency Contact</Label>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{tourist.emergencyContact}</p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm">Update Location</Button>
                            <Button size="sm" variant="outline">
                              Send Alert
                            </Button>
                            <Button size="sm" variant="outline">
                              Generate E-FIR
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4" />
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
