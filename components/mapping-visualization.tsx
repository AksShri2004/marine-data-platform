"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Layers, Download, Filter } from "lucide-react"

interface MapData {
  id: string
  latitude: number
  longitude: number
  species: string
  abundance: number
  temperature: number
  location: string
}

const sampleMapData: MapData[] = [
  {
    id: "1",
    latitude: 10.5,
    longitude: 76.2,
    species: "Sardinella_longiceps",
    abundance: 145,
    temperature: 24.1,
    location: "Arabian Sea",
  },
  {
    id: "2",
    latitude: 8.3,
    longitude: 77.1,
    species: "Thunnus_albacares",
    abundance: 89,
    temperature: 25.3,
    location: "Indian Ocean",
  },
  {
    id: "3",
    latitude: 12.1,
    longitude: 75.8,
    species: "Katsuwonus_pelamis",
    abundance: 67,
    temperature: 23.8,
    location: "Coastal Waters",
  },
  {
    id: "4",
    latitude: 9.7,
    longitude: 76.8,
    species: "Scomber_japonicus",
    abundance: 45,
    temperature: 24.5,
    location: "Continental Shelf",
  },
  {
    id: "5",
    latitude: 11.2,
    longitude: 75.4,
    species: "Auxis_thazard",
    abundance: 32,
    temperature: 22.9,
    location: "Deep Waters",
  },
]

export function MappingVisualization() {
  const [selectedLayer, setSelectedLayer] = useState<string>("abundance")
  const [selectedSpecies, setSelectedSpecies] = useState<string>("all")

  const filteredData =
    selectedSpecies === "all" ? sampleMapData : sampleMapData.filter((d) => d.species === selectedSpecies)

  const uniqueSpecies = Array.from(new Set(sampleMapData.map((d) => d.species)))

  const getMarkerColor = (value: number, type: string) => {
    if (type === "abundance") {
      if (value > 100) return "bg-red-500"
      if (value > 50) return "bg-orange-500"
      return "bg-yellow-500"
    } else {
      if (value > 24) return "bg-red-500"
      if (value > 22) return "bg-orange-500"
      return "bg-blue-500"
    }
  }

  const getMarkerSize = (value: number, type: string) => {
    if (type === "abundance") {
      if (value > 100) return "w-6 h-6"
      if (value > 50) return "w-4 h-4"
      return "w-3 h-3"
    } else {
      return "w-4 h-4"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          Spatial Distribution Map
        </CardTitle>
        <CardDescription>
          Visualize species distribution and environmental data across sampling locations
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Controls */}
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-muted-foreground" />
            <Select value={selectedLayer} onValueChange={setSelectedLayer}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="abundance">Species Abundance</SelectItem>
                <SelectItem value="temperature">Temperature</SelectItem>
                <SelectItem value="biodiversity">Biodiversity Hotspots</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={selectedSpecies} onValueChange={setSelectedSpecies}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Species</SelectItem>
                {uniqueSpecies.map((species) => (
                  <SelectItem key={species} value={species}>
                    {species.replace(/_/g, " ")}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Map
          </Button>
        </div>

        {/* Map Visualization */}
        <div className="relative bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 rounded-lg p-6 h-80 overflow-hidden border">
          {/* Realistic Map Background */}
          <div className="absolute inset-0">
            <svg className="w-full h-full" viewBox="0 0 400 320">
              {/* Ocean background */}
              <rect width="400" height="320" fill="currentColor" className="text-blue-200 dark:text-blue-800" />

              {/* Indian coastline approximation */}
              <path
                d="M 50 80 Q 80 60 120 70 Q 160 75 200 85 Q 240 95 280 110 Q 320 125 350 140 L 350 180 Q 320 170 280 165 Q 240 160 200 170 Q 160 180 120 190 Q 80 200 50 210 Z"
                fill="currentColor"
                className="text-green-200 dark:text-green-800"
                opacity="0.7"
              />

              {/* Kerala coastline detail */}
              <path
                d="M 80 120 Q 100 115 120 125 Q 140 135 160 145 Q 180 155 200 165 L 200 200 Q 180 190 160 185 Q 140 180 120 175 Q 100 170 80 165 Z"
                fill="currentColor"
                className="text-green-300 dark:text-green-700"
                opacity="0.8"
              />

              {/* Lakshadweep islands */}
              <circle cx="60" cy="160" r="3" fill="currentColor" className="text-green-400" />
              <circle cx="65" cy="165" r="2" fill="currentColor" className="text-green-400" />
              <circle cx="70" cy="170" r="2.5" fill="currentColor" className="text-green-400" />

              {/* Depth contours */}
              <path
                d="M 100 100 Q 150 105 200 115 Q 250 125 300 140"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
                className="text-blue-300 dark:text-blue-600"
                opacity="0.5"
                strokeDasharray="5,5"
              />
              <path
                d="M 120 130 Q 170 135 220 145 Q 270 155 320 170"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
                className="text-blue-300 dark:text-blue-600"
                opacity="0.5"
                strokeDasharray="5,5"
              />

              {/* Coordinate labels */}
              <text x="20" y="100" fontSize="10" fill="currentColor" className="text-muted-foreground">
                12°N
              </text>
              <text x="20" y="160" fontSize="10" fill="currentColor" className="text-muted-foreground">
                10°N
              </text>
              <text x="20" y="220" fontSize="10" fill="currentColor" className="text-muted-foreground">
                8°N
              </text>
              <text x="100" y="300" fontSize="10" fill="currentColor" className="text-muted-foreground">
                75°E
              </text>
              <text x="200" y="300" fontSize="10" fill="currentColor" className="text-muted-foreground">
                76°E
              </text>
              <text x="300" y="300" fontSize="10" fill="currentColor" className="text-muted-foreground">
                77°E
              </text>
            </svg>
          </div>

          {/* Map Points */}
          {filteredData.map((point) => {
            const x = ((point.longitude - 75) / 2.5) * 100
            const y = ((12.5 - point.latitude) / 4) * 100
            const value = selectedLayer === "abundance" ? point.abundance : point.temperature

            return (
              <div
                key={point.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-10"
                style={{ left: `${Math.max(5, Math.min(95, x))}%`, top: `${Math.max(5, Math.min(95, y))}%` }}
              >
                <div
                  className={`rounded-full ${getMarkerColor(value, selectedLayer)} ${getMarkerSize(value, selectedLayer)} opacity-90 hover:opacity-100 transition-all duration-200 hover:scale-125 border-2 border-white shadow-lg`}
                />

                {/* Enhanced Tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                  <div className="bg-popover text-popover-foreground text-xs rounded-lg p-3 shadow-xl border min-w-52">
                    <div className="font-semibold text-sm">{point.species.replace(/_/g, " ")}</div>
                    <div className="text-muted-foreground mb-2">
                      {point.location} ({point.latitude}°N, {point.longitude}°E)
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span>Abundance:</span>
                        <span className="font-medium">{point.abundance} specimens</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Temperature:</span>
                        <span className="font-medium">{point.temperature}°C</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 border">
            <div className="text-sm font-medium mb-2">
              {selectedLayer === "abundance" ? "Abundance Level" : "Temperature Range"}
            </div>
            <div className="space-y-1">
              {selectedLayer === "abundance" ? (
                <>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                    <span className="text-xs">High (&gt;100)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full" />
                    <span className="text-xs">Medium (50-100)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                    <span className="text-xs">Low (&lt;50)</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                    <span className="text-xs">Warm (&gt;24°C)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full" />
                    <span className="text-xs">Moderate (22-24°C)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full" />
                    <span className="text-xs">Cool (&lt;22°C)</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{filteredData.length}</div>
            <div className="text-sm text-muted-foreground">Sampling Sites</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">
              {Math.round(filteredData.reduce((sum, d) => sum + d.abundance, 0) / filteredData.length)}
            </div>
            <div className="text-sm text-muted-foreground">Avg Abundance</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">
              {(filteredData.reduce((sum, d) => sum + d.temperature, 0) / filteredData.length).toFixed(1)}°C
            </div>
            <div className="text-sm text-muted-foreground">Avg Temperature</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{new Set(filteredData.map((d) => d.species)).size}</div>
            <div className="text-sm text-muted-foreground">Species Found</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
