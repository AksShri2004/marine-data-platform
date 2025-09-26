"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Fish, FileText, ImageIcon, MapPin, TrendingUp, Dna } from "lucide-react"

interface SearchResult {
  id: string
  type: "species" | "dataset" | "location" | "trend" | "file" | "edna"
  title: string
  description: string
  metadata?: Record<string, any>
  icon: React.ReactNode
}

const mockSearchResults: SearchResult[] = [
  // Species Data
  {
    id: "sp1",
    type: "species",
    title: "Sardinella longiceps",
    description: "Oil sardine - 245 specimens recorded across 12 locations, peak abundance in May-June",
    metadata: { abundance: 245, locations: 12, trend: "increasing", avgLength: "14.2cm" },
    icon: <Fish className="h-4 w-4" />,
  },
  {
    id: "sp2",
    type: "species",
    title: "Thunnus albacares",
    description: "Yellowfin tuna - 89 specimens, commercial importance high, declining trend",
    metadata: { abundance: 89, locations: 8, trend: "declining", avgWeight: "45.6kg" },
    icon: <Fish className="h-4 w-4" />,
  },
  {
    id: "sp3",
    type: "species",
    title: "Katsuwonus pelamis",
    description: "Skipjack tuna - 156 specimens, stable population, migratory species",
    metadata: { abundance: 156, locations: 15, trend: "stable", migration: "seasonal" },
    icon: <Fish className="h-4 w-4" />,
  },
  {
    id: "sp4",
    type: "species",
    title: "Rastrelliger kanagurta",
    description: "Indian mackerel - 312 specimens, high commercial value, spawning season data available",
    metadata: { abundance: 312, locations: 18, trend: "increasing", spawning: "March-May" },
    icon: <Fish className="h-4 w-4" />,
  },

  // Oceanographic Datasets
  {
    id: "ds1",
    type: "dataset",
    title: "Arabian Sea Monsoon Survey 2023",
    description: "Comprehensive oceanographic data: temperature, salinity, oxygen levels across 45 stations",
    metadata: { records: 2156, stations: 45, dateRange: "Jun-Sep 2023", parameters: "T,S,O2,pH" },
    icon: <FileText className="h-4 w-4" />,
  },
  {
    id: "ds2",
    type: "dataset",
    title: "Coastal Upwelling Study - Kerala",
    description: "Multi-year dataset tracking upwelling patterns and nutrient distribution",
    metadata: { records: 1834, years: "2020-2023", depth: "0-200m", nutrients: "NO3,PO4,SiO4" },
    icon: <FileText className="h-4 w-4" />,
  },
  {
    id: "ds3",
    type: "dataset",
    title: "Fish Landing Statistics - Cochin Port",
    description: "Daily fish catch data with species composition and market prices",
    metadata: { records: 3650, species: 45, period: "2019-2023", economic: "₹2.3Cr value" },
    icon: <FileText className="h-4 w-4" />,
  },

  // Sampling Locations
  {
    id: "loc1",
    type: "location",
    title: "Biodiversity Hotspot - Lakshadweep",
    description: "Coral reef ecosystem with 28 fish species, pristine water quality",
    metadata: { species: 28, depth: "5-40m", habitat: "coral reef", protection: "marine park" },
    icon: <MapPin className="h-4 w-4" />,
  },
  {
    id: "loc2",
    type: "location",
    title: "Fishing Ground Alpha (9.2°N, 75.8°E)",
    description: "High-yield commercial fishing area, seasonal tuna aggregation site",
    metadata: { yield: "high", species: 15, season: "Oct-Mar", depth: "80-150m" },
    icon: <MapPin className="h-4 w-4" />,
  },
  {
    id: "loc3",
    type: "location",
    title: "Estuary Monitoring Site - Vembanad",
    description: "Brackish water ecosystem, nursery ground for multiple species",
    metadata: { salinity: "5-25ppt", juveniles: 12, mangroves: "present", pollution: "moderate" },
    icon: <MapPin className="h-4 w-4" />,
  },

  // Uploaded Files
  {
    id: "file1",
    type: "file",
    title: "otolith_sardinella_batch_01.jpg",
    description: "Otolith image collection - 15 specimens, automated classification 94% accuracy",
    metadata: { specimens: 15, confidence: 94, species: "Sardinella longiceps", date: "2024-01-15" },
    icon: <ImageIcon className="h-4 w-4" />,
  },
  {
    id: "file2",
    type: "file",
    title: "tuna_otolith_morphometry.csv",
    description: "Morphometric measurements of tuna otoliths for age determination",
    metadata: { measurements: 156, parameters: "length,width,area", species: "Thunnus spp", method: "ImageJ" },
    icon: <FileText className="h-4 w-4" />,
  },
  {
    id: "file3",
    type: "file",
    title: "underwater_survey_video_site12.mp4",
    description: "Underwater visual census video, 45-minute transect survey",
    metadata: { duration: "45min", transect: "100m", species: 18, visibility: "15m" },
    icon: <ImageIcon className="h-4 w-4" />,
  },

  // eDNA Data
  {
    id: "edna1",
    type: "edna",
    title: "Coastal eDNA Sample - COI Barcodes",
    description: "Environmental DNA sequences from coastal waters, 23 species identified",
    metadata: { sequences: 156, species: 23, marker: "COI", match: "98.5%", location: "coastal" },
    icon: <Dna className="h-4 w-4" />,
  },
  {
    id: "edna2",
    type: "edna",
    title: "Deep Sea eDNA Survey - 16S rRNA",
    description: "Metabarcoding results from 200m depth, novel species detected",
    metadata: { sequences: 89, depth: "200m", marker: "16S", novel: 3, diversity: "high" },
    icon: <Dna className="h-4 w-4" />,
  },

  // Analytical Trends
  {
    id: "trend1",
    type: "trend",
    title: "Temperature-Abundance Correlation",
    description: "Strong positive correlation (r=0.78) between SST and sardine abundance",
    metadata: { correlation: 0.78, significance: "p<0.001", timeframe: "2018-2023", species: "sardine" },
    icon: <TrendingUp className="h-4 w-4" />,
  },
  {
    id: "trend2",
    type: "trend",
    title: "Seasonal Migration Pattern - Tuna",
    description: "Predictable migration timing linked to monsoon onset and thermocline depth",
    metadata: { pattern: "seasonal", driver: "monsoon", depth: "thermocline", predictability: "high" },
    icon: <TrendingUp className="h-4 w-4" />,
  },
  {
    id: "trend3",
    type: "trend",
    title: "Biodiversity Decline - Coastal Areas",
    description: "15% species richness decline in coastal areas over past 5 years",
    metadata: { decline: "15%", timeframe: "2019-2023", cause: "anthropogenic", urgency: "high" },
    icon: <TrendingUp className="h-4 w-4" />,
  },
  {
    id: "trend4",
    type: "trend",
    title: "Otolith Shape Analysis - Species Discrimination",
    description: "Machine learning model achieves 96% accuracy in species identification",
    metadata: { accuracy: "96%", method: "CNN", species: 12, validation: "cross-validated" },
    icon: <TrendingUp className="h-4 w-4" />,
  },
]

export function GlobalSearch() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filteredResults, setFilteredResults] = useState<SearchResult[]>([])
  const [selectedType, setSelectedType] = useState<string>("all")

  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredResults([])
      return
    }

    const filtered = mockSearchResults.filter((result) => {
      const matchesQuery =
        result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        result.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (result.metadata &&
          Object.values(result.metadata).some((value) =>
            String(value).toLowerCase().includes(searchQuery.toLowerCase()),
          ))

      const matchesType = selectedType === "all" || result.type === selectedType

      return matchesQuery && matchesType
    })

    setFilteredResults(filtered)
  }, [searchQuery, selectedType])

  const getTypeColor = (type: string) => {
    switch (type) {
      case "species":
        return "bg-blue-100 text-blue-800"
      case "dataset":
        return "bg-green-100 text-green-800"
      case "location":
        return "bg-purple-100 text-purple-800"
      case "trend":
        return "bg-orange-100 text-orange-800"
      case "file":
        return "bg-gray-100 text-gray-800"
      case "edna":
        return "bg-teal-100 text-teal-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const typeFilters = [
    { value: "all", label: "All Results", icon: <Search className="h-4 w-4" /> },
    { value: "species", label: "Species", icon: <Fish className="h-4 w-4" /> },
    { value: "dataset", label: "Datasets", icon: <FileText className="h-4 w-4" /> },
    { value: "location", label: "Locations", icon: <MapPin className="h-4 w-4" /> },
    { value: "file", label: "Files", icon: <ImageIcon className="h-4 w-4" /> },
    { value: "edna", label: "eDNA", icon: <Dna className="h-4 w-4" /> },
    { value: "trend", label: "Trends", icon: <TrendingUp className="h-4 w-4" /> },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Search className="h-5 w-5 text-primary" />
          Global Search
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search species, datasets, locations, files, eDNA..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {searchQuery && (
            <div className="mt-2 border rounded-lg bg-background shadow-lg max-h-80 overflow-y-auto">
              {filteredResults.length === 0 ? (
                <div className="py-6 text-center text-sm text-muted-foreground">
                  No results found for "{searchQuery}"
                </div>
              ) : (
                <div className="p-2">
                  <div className="text-xs text-muted-foreground mb-2 px-2">
                    Found {filteredResults.length} result(s) for "{searchQuery}"
                  </div>
                  <div className="space-y-2">
                    {filteredResults.map((result) => (
                      <div
                        key={result.id}
                        className="flex items-start gap-3 p-3 cursor-pointer hover:bg-muted/50 rounded-lg border"
                      >
                        <div className="flex-shrink-0 p-2 bg-primary/10 rounded-lg">{result.icon}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-sm truncate">{result.title}</h4>
                            <Badge variant="secondary" className={`text-xs ${getTypeColor(result.type)}`}>
                              {result.type}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mb-2">{result.description}</p>

                          {result.metadata && (
                            <div className="flex flex-wrap gap-1">
                              {Object.entries(result.metadata)
                                .slice(0, 3)
                                .map(([key, value]) => (
                                  <Badge key={key} variant="outline" className="text-xs">
                                    {key}: {value}
                                  </Badge>
                                ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Type Filters */}
        <div className="flex flex-wrap gap-2">
          {typeFilters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setSelectedType(filter.value)}
              className={`flex items-center gap-1 px-3 py-1.5 text-xs rounded-full border transition-colors ${
                selectedType === filter.value
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background hover:bg-muted border-border"
              }`}
            >
              {filter.icon}
              {filter.label}
            </button>
          ))}
        </div>

        {/* Quick Actions */}
        {!searchQuery && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-muted-foreground">Quick Actions</h4>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setSearchQuery("Sardinella")}
                className="flex items-center gap-2 p-2 text-xs bg-muted rounded-lg hover:bg-muted/80 transition-colors"
              >
                <Fish className="h-3 w-3" />
                Search Sardine
              </button>
              <button
                onClick={() => setSearchQuery("tuna")}
                className="flex items-center gap-2 p-2 text-xs bg-muted rounded-lg hover:bg-muted/80 transition-colors"
              >
                <Fish className="h-3 w-3" />
                Tuna Species
              </button>
              <button
                onClick={() => setSearchQuery("Arabian Sea")}
                className="flex items-center gap-2 p-2 text-xs bg-muted rounded-lg hover:bg-muted/80 transition-colors"
              >
                <MapPin className="h-3 w-3" />
                Arabian Sea
              </button>
              <button
                onClick={() => setSearchQuery("otolith")}
                className="flex items-center gap-2 p-2 text-xs bg-muted rounded-lg hover:bg-muted/80 transition-colors"
              >
                <ImageIcon className="h-3 w-3" />
                Otolith Data
              </button>
              <button
                onClick={() => setSearchQuery("eDNA")}
                className="flex items-center gap-2 p-2 text-xs bg-muted rounded-lg hover:bg-muted/80 transition-colors"
              >
                <Dna className="h-3 w-3" />
                eDNA Samples
              </button>
              <button
                onClick={() => setSearchQuery("correlation")}
                className="flex items-center gap-2 p-2 text-xs bg-muted rounded-lg hover:bg-muted/80 transition-colors"
              >
                <TrendingUp className="h-3 w-3" />
                Correlations
              </button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
