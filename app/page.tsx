"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Upload, FileText, ImageIcon, Dna, BarChart3, Fish, Waves } from "lucide-react"
import { FileUploadZone } from "@/components/file-upload-zone"
import { DataVisualization } from "@/components/data-visualization"
import { SpeciesIdentification } from "@/components/species-identification"
import { ChatInterface } from "@/components/chat-interface"
import { RealMap } from "@/components/real-map"
import { CorrelationAnalysis } from "@/components/correlation-analysis"
import { GlobalSearch } from "@/components/global-search"

export default function MarineDataPlatform() {
  const [activeResearch, setActiveResearch] = useState({
    title: "Arabian Sea Monsoon Impact Study",
    location: "Kerala Coast & Lakshadweep Islands",
    period: "June 2024 - Present",
    description:
      "Investigating the effects of monsoon patterns on fish migration and species diversity in the Arabian Sea region",
  })

  const [uploadedFiles, setUploadedFiles] = useState<
    Array<{
      name: string
      type: string
      size: number
      status: "uploading" | "complete" | "error"
      progress: number
    }>
  >([
    {
      name: "kerala_coast_survey_june2024.csv",
      type: "Fish Survey CSV",
      size: 2456789,
      status: "complete",
      progress: 100,
    },
    {
      name: "lakshadweep_oceanographic_data.csv",
      type: "Oceanographic CSV",
      size: 1834567,
      status: "complete",
      progress: 100,
    },
    { name: "sardine_otoliths_batch1.zip", type: "Otolith Images", size: 15678234, status: "complete", progress: 100 },
    { name: "edna_samples_monsoon_sites.fasta", type: "eDNA FASTA", size: 987654, status: "complete", progress: 100 },
  ])

  const handleFileUpload = (files: FileList | null, dataType: string) => {
    if (!files) return

    Array.from(files).forEach((file) => {
      const newFile = {
        name: file.name,
        type: dataType,
        size: file.size,
        status: "uploading" as const,
        progress: 0,
      }

      setUploadedFiles((prev) => [...prev, newFile])

      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadedFiles((prev) =>
          prev.map((f) =>
            f.name === file.name && f.status === "uploading" ? { ...f, progress: Math.min(f.progress + 20, 100) } : f,
          ),
        )
      }, 200)

      setTimeout(() => {
        clearInterval(interval)
        setUploadedFiles((prev) =>
          prev.map((f) => (f.name === file.name ? { ...f, status: "complete", progress: 100 } : f)),
        )
      }, 1000)
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Waves className="h-8 w-8 text-primary" />
                <Fish className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Marine Data Platform</h1>
                <p className="text-sm text-muted-foreground">AI-Enabled Unified Marine Research Hub</p>
              </div>
            </div>
            <div className="text-right">
              <Badge variant="secondary" className="mb-1">
                Active Research
              </Badge>
              <p className="text-sm font-medium">{activeResearch.title}</p>
              <p className="text-xs text-muted-foreground">{activeResearch.location}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Card className="mb-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold mb-2">{activeResearch.title}</h2>
                <p className="text-muted-foreground mb-3">{activeResearch.description}</p>
                <div className="flex gap-4 text-sm">
                  <span>
                    <strong>Location:</strong> {activeResearch.location}
                  </span>
                  <span>
                    <strong>Period:</strong> {activeResearch.period}
                  </span>
                  <span>
                    <strong>Status:</strong> <Badge variant="default">Data Analysis Phase</Badge>
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">94.2%</div>
                <div className="text-xs text-muted-foreground">Species ID Accuracy</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-primary" />
                  Research Data Management
                </CardTitle>
                <CardDescription>Upload additional data for the {activeResearch.title} project</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="ocean" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="ocean" className="flex items-center gap-1">
                      <Waves className="h-4 w-4" />
                      Ocean
                    </TabsTrigger>
                    <TabsTrigger value="fish" className="flex items-center gap-1">
                      <Fish className="h-4 w-4" />
                      Fish
                    </TabsTrigger>
                    <TabsTrigger value="otolith" className="flex items-center gap-1">
                      <ImageIcon className="h-4 w-4" />
                      Otolith
                    </TabsTrigger>
                    <TabsTrigger value="edna" className="flex items-center gap-1">
                      <Dna className="h-4 w-4" />
                      eDNA
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="ocean" className="space-y-4">
                    <FileUploadZone
                      accept=".csv"
                      onFileUpload={(files) => handleFileUpload(files, "Oceanographic CSV")}
                      title="Oceanographic Data"
                      description="Upload CSV files with temperature, salinity, depth measurements"
                      icon={<Waves className="h-8 w-8 text-primary" />}
                    />
                  </TabsContent>

                  <TabsContent value="fish" className="space-y-4">
                    <FileUploadZone
                      accept=".csv"
                      onFileUpload={(files) => handleFileUpload(files, "Fish Survey CSV")}
                      title="Fish Survey Data"
                      description="Upload CSV files with species abundance and distribution data"
                      icon={<Fish className="h-8 w-8 text-primary" />}
                    />
                  </TabsContent>

                  <TabsContent value="otolith" className="space-y-4">
                    <FileUploadZone
                      accept=".jpg,.jpeg,.png,.gif"
                      onFileUpload={(files) => handleFileUpload(files, "Otolith Images")}
                      title="Otolith Images"
                      description="Upload otolith images for AI-powered species identification"
                      icon={<ImageIcon className="h-8 w-8 text-primary" />}
                    />
                  </TabsContent>

                  <TabsContent value="edna" className="space-y-4">
                    <FileUploadZone
                      accept=".fasta,.fa,.fas"
                      onFileUpload={(files) => handleFileUpload(files, "eDNA FASTA")}
                      title="eDNA Sequences"
                      description="Upload FASTA files for environmental DNA analysis"
                      icon={<Dna className="h-8 w-8 text-primary" />}
                    />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            <Tabs defaultValue="visualization" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="visualization">Monsoon Trends</TabsTrigger>
                <TabsTrigger value="mapping">Study Sites</TabsTrigger>
                <TabsTrigger value="correlation">Fish-Climate Links</TabsTrigger>
                <TabsTrigger value="species">Species Analysis</TabsTrigger>
              </TabsList>

              <TabsContent value="visualization" className="space-y-4">
                <DataVisualization />
              </TabsContent>

              <TabsContent value="mapping" className="space-y-4">
                <RealMap />
              </TabsContent>

              <TabsContent value="correlation" className="space-y-4">
                <CorrelationAnalysis />
              </TabsContent>

              <TabsContent value="species" className="space-y-4">
                <SpeciesIdentification />
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* GlobalSearch Component */}
            <GlobalSearch />

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Research Files ({uploadedFiles.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {uploadedFiles.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">No files uploaded yet</p>
                ) : (
                  uploadedFiles.map((file, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{file.name}</p>
                          <p className="text-xs text-muted-foreground">{file.type}</p>
                        </div>
                        <Badge
                          variant={
                            file.status === "complete"
                              ? "default"
                              : file.status === "error"
                                ? "destructive"
                                : "secondary"
                          }
                        >
                          {file.status}
                        </Badge>
                      </div>
                      {file.status === "uploading" && <Progress value={file.progress} className="h-2" />}
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Study Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Sampling Sites</span>
                  <span className="font-semibold">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Species Identified</span>
                  <span className="font-semibold">47</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">eDNA Sequences</span>
                  <span className="font-semibold">1,247</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Otolith Images</span>
                  <span className="font-semibold">834</span>
                </div>
              </CardContent>
            </Card>

            {/* AI Chat Interface */}
            <ChatInterface />
          </div>
        </div>
      </div>
    </div>
  )
}
