"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, Scan, CheckCircle, Camera, Fingerprint, CreditCard, Eye, AlertTriangle, Clock } from "lucide-react"

// Mock verification data
const mockVerifications = [
  {
    id: "VER001",
    touristId: "TID001",
    touristName: "John Smith",
    documentType: "Passport",
    documentNumber: "US123456789",
    verificationStatus: "verified",
    verificationDate: "2024-01-15",
    biometricStatus: "completed",
    riskScore: 15,
    verifiedBy: "Officer Kumar",
  },
  {
    id: "VER002",
    touristId: "TID002",
    touristName: "Sarah Johnson",
    documentType: "Passport",
    documentNumber: "UK987654321",
    verificationStatus: "pending",
    verificationDate: "2024-01-18",
    biometricStatus: "pending",
    riskScore: 75,
    verifiedBy: "Officer Sharma",
  },
  {
    id: "VER003",
    touristId: "TID003",
    touristName: "Raj Patel",
    documentType: "Aadhaar",
    documentNumber: "1234-5678-9012",
    verificationStatus: "verified",
    verificationDate: "2024-01-20",
    biometricStatus: "completed",
    riskScore: 10,
    verifiedBy: "Officer Singh",
  },
]

export function DigitalIDVerification() {
  const [selectedVerification, setSelectedVerification] = useState<any>(null)
  const [showVerificationForm, setShowVerificationForm] = useState(false)
  const [scanningDocument, setScanningDocument] = useState(false)
  const [capturingBiometric, setCapturingBiometric] = useState(false)

  const getVerificationStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "default"
      case "pending":
        return "secondary"
      case "failed":
        return "destructive"
      case "expired":
        return "outline"
      default:
        return "outline"
    }
  }

  const getRiskScoreColor = (score: number) => {
    if (score <= 30) return "text-green-600"
    if (score <= 60) return "text-orange-600"
    return "text-red-600"
  }

  const getRiskLevel = (score: number) => {
    if (score <= 30) return "Low"
    if (score <= 60) return "Medium"
    return "High"
  }

  const simulateDocumentScan = () => {
    setScanningDocument(true)
    setTimeout(() => {
      setScanningDocument(false)
    }, 3000)
  }

  const simulateBiometricCapture = () => {
    setCapturingBiometric(true)
    setTimeout(() => {
      setCapturingBiometric(false)
    }, 2000)
  }

  return (
    <div className="space-y-6">
      {/* Verification Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Verified IDs</p>
                <p className="text-2xl font-bold">
                  {mockVerifications.filter((v) => v.verificationStatus === "verified").length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 opacity-80" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Pending</p>
                <p className="text-2xl font-bold">
                  {mockVerifications.filter((v) => v.verificationStatus === "pending").length}
                </p>
              </div>
              <Clock className="w-8 h-8 opacity-80" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">High Risk</p>
                <p className="text-2xl font-bold">{mockVerifications.filter((v) => v.riskScore > 60).length}</p>
              </div>
              <AlertTriangle className="w-8 h-8 opacity-80" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Biometric Complete</p>
                <p className="text-2xl font-bold">
                  {mockVerifications.filter((v) => v.biometricStatus === "completed").length}
                </p>
              </div>
              <Fingerprint className="w-8 h-8 opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Verification Controls */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Digital ID Verification System
              </CardTitle>
              <CardDescription>Secure identity verification with biometric authentication</CardDescription>
            </div>
            <Button onClick={() => setShowVerificationForm(true)}>
              <Scan className="w-4 h-4 mr-2" />
              New Verification
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Verification Form Dialog */}
      <Dialog open={showVerificationForm} onOpenChange={setShowVerificationForm}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Digital ID Verification Process</DialogTitle>
            <DialogDescription>
              Complete identity verification with document scanning and biometric capture
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="document" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="document">Document Scan</TabsTrigger>
              <TabsTrigger value="biometric">Biometric Capture</TabsTrigger>
              <TabsTrigger value="verification">Verification</TabsTrigger>
            </TabsList>

            <TabsContent value="document" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Document Scanning
                  </CardTitle>
                  <CardDescription>Scan and verify identity documents</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Tourist ID</Label>
                      <Input placeholder="Enter tourist ID" />
                    </div>
                    <div>
                      <Label>Document Type</Label>
                      <select className="w-full p-2 border rounded-md">
                        <option>Select document type</option>
                        <option>Passport</option>
                        <option>Aadhaar Card</option>
                        <option>Driver's License</option>
                        <option>Voter ID</option>
                      </select>
                    </div>
                  </div>

                  {/* Document Scanner Simulation */}
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                    {scanningDocument ? (
                      <div className="space-y-4">
                        <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"></div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Scanning document...</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div className="bg-blue-500 h-2 rounded-full animate-pulse" style={{ width: "60%" }}></div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Camera className="w-16 h-16 text-gray-400 mx-auto" />
                        <div>
                          <p className="text-lg font-medium">Place document in scanner</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Ensure document is flat and well-lit
                          </p>
                        </div>
                        <Button onClick={simulateDocumentScan}>
                          <Scan className="w-4 h-4 mr-2" />
                          Start Scanning
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="biometric" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Fingerprint className="w-5 h-5" />
                    Biometric Authentication
                  </CardTitle>
                  <CardDescription>Capture fingerprints and facial recognition</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Fingerprint Capture */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border rounded-lg p-6 text-center">
                      <h3 className="font-medium mb-4">Fingerprint Capture</h3>
                      {capturingBiometric ? (
                        <div className="space-y-4">
                          <div className="w-24 h-24 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Capturing fingerprint...</p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto">
                            <Fingerprint className="w-12 h-12 text-gray-400" />
                          </div>
                          <Button onClick={simulateBiometricCapture}>Capture Fingerprint</Button>
                        </div>
                      )}
                    </div>

                    <div className="border rounded-lg p-6 text-center">
                      <h3 className="font-medium mb-4">Facial Recognition</h3>
                      <div className="space-y-4">
                        <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto">
                          <Eye className="w-12 h-12 text-gray-400" />
                        </div>
                        <Button variant="outline">
                          <Camera className="w-4 h-4 mr-2" />
                          Capture Photo
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="verification" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Verification Results
                  </CardTitle>
                  <CardDescription>Review and confirm identity verification</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Document Verification</Label>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-sm">Document verified successfully</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Biometric Match</Label>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-sm">98% match confidence</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Risk Assessment</Label>
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-green-500 rounded-full"></div>
                        <span className="text-sm">Low Risk (Score: 15)</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Verification Status</Label>
                      <Badge variant="default">Verified</Badge>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button>Complete Verification</Button>
                    <Button variant="outline" onClick={() => setShowVerificationForm(false)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      {/* Verification Records */}
      <Card>
        <CardHeader>
          <CardTitle>Verification Records ({mockVerifications.length})</CardTitle>
          <CardDescription>Digital ID verification history and status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockVerifications.map((verification) => (
              <div
                key={verification.id}
                className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-white">
                      <Shield className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold">{verification.touristName}</h3>
                        <Badge variant="outline" className="text-xs">
                          {verification.touristId}
                        </Badge>
                        <Badge
                          variant={getVerificationStatusColor(verification.verificationStatus)}
                          className="text-xs"
                        >
                          {verification.verificationStatus}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <div>
                          <span className="font-medium">Document:</span> {verification.documentType}
                        </div>
                        <div>
                          <span className="font-medium">Number:</span> {verification.documentNumber}
                        </div>
                        <div>
                          <span className="font-medium">Risk Score:</span>
                          <span className={`ml-1 font-medium ${getRiskScoreColor(verification.riskScore)}`}>
                            {verification.riskScore} ({getRiskLevel(verification.riskScore)})
                          </span>
                        </div>
                        <div>
                          <span className="font-medium">Verified by:</span> {verification.verifiedBy}
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center gap-1">
                          <Fingerprint className="w-3 h-3" />
                          Biometric: {verification.biometricStatus}
                        </div>
                        <div>Verified: {verification.verificationDate}</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-1" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      Re-verify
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
