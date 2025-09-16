"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Upload, Download, CreditCard, Sparkles, Star, Shield, Zap, Award, Lock } from "lucide-react"

interface IDCardData {
  name: string
  jobTitle: string
  company: string
  employeeId: string
  department: string
  photo: string
}

export default function IDCardGenerator() {
  const [cardData, setCardData] = useState<IDCardData>({
    name: "",
    jobTitle: "",
    company: "",
    employeeId: "",
    department: "",
    photo: "",
  })

  const handleInputChange = (field: keyof IDCardData, value: string) => {
    setCardData((prev) => ({ ...prev, [field]: value }))
  }

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setCardData((prev) => ({ ...prev, photo: e.target?.result as string }))
      }
      reader.readAsDataURL(file)
    }
  }

  const downloadCard = () => {
    const cardElement = document.getElementById("id-card")
    if (cardElement) {
      alert("Download functionality would be implemented here with html2canvas or similar library")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-emerald-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-r from-violet-500/10 to-pink-500/10 rounded-full blur-3xl animate-spin [animation-duration:30s]"></div>
      </div>

      <header className="relative border-b border-white/10 bg-slate-900/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-transparent to-purple-500/20"></div>
        <div className="container mx-auto px-4 py-8 relative z-10">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 to-purple-600/30 rounded-2xl blur-xl animate-pulse"></div>
              <div className="relative z-10 p-3 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
                <CreditCard className="h-8 w-8 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-5xl font-bold text-white drop-shadow-lg">ID Card Generator</h1>
              <div className="flex items-center gap-2 mt-2">
                <Zap className="h-4 w-4 text-yellow-400 animate-pulse" />
                <p className="text-gray-100">Create stunning professional ID cards with AI-powered design</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="h-fit shadow-2xl border-0 bg-slate-800/90 backdrop-blur-xl border border-white/20 hover:bg-slate-800/95 transition-all duration-500">
            <CardHeader className="pb-6">
              <CardTitle className="flex items-center gap-3 text-xl text-gray-100">
                <div className="p-3 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-xl backdrop-blur-sm border border-white/20">
                  <Upload className="h-5 w-5 text-blue-300" />
                </div>
                Personal Information
                <div className="ml-auto">
                  <Award className="h-5 w-5 text-yellow-400 animate-bounce" />
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-4">
                <Label htmlFor="photo" className="text-base font-medium text-gray-100">
                  Profile Photo
                </Label>
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 to-purple-600/30 rounded-full blur-xl animate-pulse"></div>
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-full blur-lg animate-pulse delay-500"></div>
                    <Avatar className="h-28 w-28 border-4 border-white/30 shadow-2xl relative z-10 backdrop-blur-sm">
                      <AvatarImage src={cardData.photo || "/placeholder.svg"} alt="Profile" />
                      <AvatarFallback className="text-2xl font-bold bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                        {cardData.name ? cardData.name.charAt(0).toUpperCase() : "U"}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="flex-1">
                    <Input
                      id="photo"
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="cursor-pointer border-2 border-dashed border-blue-400/50 hover:border-blue-400/80 transition-all duration-300 bg-white/10 backdrop-blur-sm text-white placeholder:text-gray-400 hover:bg-white/15"
                    />
                    <p className="text-sm text-gray-400 mt-2 flex items-center gap-1">
                      <Star className="h-3 w-3 text-yellow-400" />
                      Upload a square image for best results
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="name" className="text-base font-medium text-gray-100">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={cardData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="h-12 border-2 border-white/20 focus:border-blue-400/50 transition-all duration-300 bg-white/10 backdrop-blur-sm text-white placeholder:text-gray-400 hover:bg-white/15 focus:bg-white/20"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="employeeId" className="text-base font-medium text-gray-100">
                    Employee ID
                  </Label>
                  <Input
                    id="employeeId"
                    placeholder="EMP001"
                    value={cardData.employeeId}
                    onChange={(e) => handleInputChange("employeeId", e.target.value)}
                    className="h-12 border-2 border-white/20 focus:border-blue-400/50 transition-all duration-300 bg-white/10 backdrop-blur-sm text-white placeholder:text-gray-400 hover:bg-white/15 focus:bg-white/20"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="jobTitle" className="text-base font-medium text-gray-100">
                  Job Title
                </Label>
                <Input
                  id="jobTitle"
                  placeholder="Software Engineer"
                  value={cardData.jobTitle}
                  onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                  className="h-12 border-2 border-white/20 focus:border-blue-400/50 transition-all duration-300 bg-white/10 backdrop-blur-sm text-white placeholder:text-gray-400 hover:bg-white/15 focus:bg-white/20"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="company" className="text-base font-medium text-gray-100">
                    Company
                  </Label>
                  <Input
                    id="company"
                    placeholder="Tech Corp"
                    value={cardData.company}
                    onChange={(e) => handleInputChange("company", e.target.value)}
                    className="h-12 border-2 border-white/20 focus:border-blue-400/50 transition-all duration-300 bg-white/10 backdrop-blur-sm text-white placeholder:text-gray-400 hover:bg-white/15 focus:bg-white/20"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="department" className="text-base font-medium text-gray-100">
                    Department
                  </Label>
                  <Input
                    id="department"
                    placeholder="Engineering"
                    value={cardData.department}
                    onChange={(e) => handleInputChange("department", e.target.value)}
                    className="h-12 border-2 border-white/20 focus:border-blue-400/50 transition-all duration-300 bg-white/10 backdrop-blur-sm text-white placeholder:text-gray-400 hover:bg-white/15 focus:bg-white/20"
                  />
                </div>
              </div>

              <Button
                onClick={downloadCard}
                className="w-full h-16 text-lg font-semibold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 hover:from-blue-500 hover:via-purple-500 hover:to-blue-500 shadow-2xl hover:shadow-blue-500/25 transition-all duration-500 transform hover:scale-[1.02] text-white border border-white/20 backdrop-blur-sm relative overflow-hidden group"
                size="lg"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                <Download className="h-6 w-6 mr-3 relative z-10" />
                <span className="relative z-10">Download Premium ID Card</span>
                <Sparkles className="h-5 w-5 ml-3 relative z-10 animate-pulse" />
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
                Live Preview
              </h2>
              <div className="flex items-center gap-2 px-3 py-1 bg-green-800/80 rounded-full border border-green-400/30 backdrop-blur-sm">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-100 font-medium">Live</span>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/40 to-purple-600/40 rounded-3xl blur-3xl scale-110 animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 rounded-3xl blur-2xl scale-105 animate-pulse delay-500"></div>

                <div
                  id="id-card"
                  className="w-[420px] h-64 bg-slate-900 rounded-3xl shadow-2xl p-6 relative overflow-hidden transform hover:scale-105 transition-all duration-500 border border-white/20 backdrop-blur-sm hover:shadow-blue-500/25"
                >
                  <div className="absolute inset-0 bg-slate-900">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-full -translate-y-24 translate-x-24 animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-emerald-500/20 to-cyan-500/20 rounded-full translate-y-20 -translate-x-20 animate-pulse delay-1000"></div>
                  </div>

                  <div className="relative z-10 h-full flex text-white bg-slate-900">
                    <div className="flex-shrink-0 mr-6">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/40 to-purple-600/40 rounded-2xl blur-lg animate-pulse"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 rounded-2xl blur-sm animate-pulse delay-500"></div>
                        <Avatar className="h-28 w-28 border-4 border-white/50 shadow-2xl relative z-10 backdrop-blur-sm">
                          <AvatarImage src={cardData.photo || "/placeholder.svg"} alt="Profile" />
                          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-2xl font-bold">
                            {cardData.name ? cardData.name.charAt(0).toUpperCase() : "U"}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-between py-2">
                      <div>
                        <h3 className="font-bold text-2xl leading-tight text-balance mb-2 text-white drop-shadow-lg">
                          {cardData.name || "Your Name"}
                        </h3>
                        <p className="text-cyan-200 font-semibold text-pretty mb-3 drop-shadow-md">
                          {cardData.jobTitle || "Job Title"}
                        </p>
                        <p className="text-sm text-gray-200 text-pretty drop-shadow-sm">
                          {cardData.department || "Department"}
                        </p>
                      </div>

                      <div className="space-y-3 mt-4">
                        <div className="flex items-center gap-2 bg-slate-800/90 rounded-lg px-3 py-2 backdrop-blur-sm border border-white/20">
                          <Lock className="h-4 w-4 text-emerald-300 animate-pulse" />
                          <p className="text-sm text-white">
                            <span className="font-semibold text-emerald-200">ID:</span>{" "}
                            <span className="text-white font-mono">{cardData.employeeId || "EMP000"}</span>
                          </p>
                        </div>
                        <p className="text-lg font-bold text-cyan-200 text-pretty drop-shadow-md">
                          {cardData.company || "Company Name"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="absolute top-4 right-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-white/30 to-white/10 rounded-2xl backdrop-blur-sm flex items-center justify-center border-2 border-white/30 shadow-xl">
                      <CreditCard className="h-6 w-6 text-white drop-shadow-lg" />
                    </div>
                  </div>

                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <div className="w-3 h-3 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full animate-pulse shadow-lg"></div>
                    <div className="w-3 h-3 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full animate-pulse delay-300 shadow-lg"></div>
                    <div className="w-3 h-3 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full animate-pulse delay-700 shadow-lg"></div>
                  </div>

                  <div className="absolute left-0 top-1/2 w-2 h-16 bg-gradient-to-b from-transparent via-white/30 to-transparent -translate-y-8 animate-pulse"></div>
                </div>
              </div>
            </div>

            <div className="text-center space-y-3">
              <p className="text-gray-200 flex items-center justify-center gap-2 text-lg">
                <Sparkles className="h-5 w-5 text-yellow-400 animate-pulse" />
                Fill in the form to see your premium ID card update in real-time
              </p>
              <p className="text-sm text-gray-300 flex items-center justify-center gap-2">
                <Shield className="h-3 w-3 text-emerald-400" />
                Professional design with advanced security features and holographic elements
              </p>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-white/10 bg-white/5 backdrop-blur-xl mt-20 relative z-10">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-300 flex items-center gap-2">
              <Award className="h-4 w-4 text-yellow-400 animate-pulse" />© 2024 ID Card Generator. Premium professional
              ID cards with AI-powered design.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-blue-400 transition-colors hover:underline flex items-center gap-1">
                <Lock className="h-3 w-3" />
                Privacy Policy
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors hover:underline flex items-center gap-1">
                <Shield className="h-3 w-3" />
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
