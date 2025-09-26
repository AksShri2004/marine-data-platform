"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Fish, Waves, Thermometer } from 'lucide-react'

interface MapPoint {
  id: string
  x: number // SVG coordinates
  y: number
  lat: number // Real coordinates for display
  lng: number
  title: string
  type: "sampling" | "species" | "station"
  data: any
}

const samplePoints: MapPoint[] = [
  {
    id: "1",
    x: 280,
    y: 180,
    lat: 10.0,
    lng: 76.0,
    title: "Cochin Sampling Site",
    type: "sampling",
    data: { species: 15, depth: "20m", temperature: "27°C" },
  },
  {
    id: "2",
    x: 150,
    y: 120,
    lat: 11.25,
    lng: 72.64,
    title: "Lakshadweep Station",
    type: "station",
    data: { temperature: "28°C", salinity: "35ppt", depth: "50m" },
  },
  {
    id: "3",
    x: 250,
    y: 200,
    lat: 9.5,
    lng: 75.5,
    title: "Tuna Aggregation Zone",
    type: "species",
    data: { species: "Yellowfin Tuna", count: 45, biomass: "2.3 tons" },
  },
  {
    id: "4",
    x: 320,
    y: 160,
    lat: 10.5,
    lng: 76.8,
    title: "Kochi Research Station",
    type: "station",
    data: { temperature: "26°C", salinity: "34ppt", currents: "0.5 m/s" },
  },
  {
    id: "5",
    x: 200,
    y: 240,
    lat: 8.5,
    lng: 74.2,
    title: "Sardine Spawning Ground",
    type: "species",
    data: { species: "Oil Sardine", count: 120, season: "Monsoon" },
  },
]

export function RealMap() {
  const [selectedPoint, setSelectedPoint] = useState<MapPoint | null>(null)
  const [hoveredPoint, setHoveredPoint] = useState<MapPoint | null>(null)

  const getPointColor = (type: string) => {
    switch (type) {
      case "sampling": return "#3b82f6" // blue
      case "species": return "#10b981" // green
      case "station": return "#f59e0b" // orange
      default: return "#6b7280"
    }
  }

  const getPointIcon = (type: string) => {
    switch (type) {
      case "sampling": return <MapPin className="h-3 w-3" />
      case "species": return <Fish className="h-3 w-3" />
      case "station": return <Thermometer className="h-3 w-3" />
      default: return <MapPin className="h-3 w-3" />
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          Interactive Map - Arabian Sea Region
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="relative w-full h-96 border rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 overflow-hidden">
            <svg
              viewBox="0 0 400 300"
              className="w-full h-full"
              style={{ background: "linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)" }}
            >
              {/* Ocean depth contours */}
              <defs>
                <pattern id="waves" patternUnits="userSpaceOnUse" width="20" height="10">
                  <path d="M0,5 Q5,0 10,5 T20,5" stroke="#60a5fa" strokeWidth="0.5" fill="none" opacity="0.3"/>
                </pattern>
              </defs>
              
              {/* Background ocean pattern */}
              <rect width="400" height="300" fill="url(#waves)" />
              
              {/* Coastline - Kerala coast */}
              <path
                d="M350,50 Q340,80 330,120 Q325,150 320,180 Q315,210 310,240 Q305,270 300,290"
                stroke="#8b5cf6"
                strokeWidth="3"
                fill="none"
                strokeDasharray="2,2"
              />
              
              {/* Lakshadweep Islands */}
              <circle cx="120" cy="100" r="4" fill="#10b981" opacity="0.7" />
              <circle cx="140" cy="120" r="3" fill="#10b981" opacity="0.7" />
              <circle cx="160" cy="140" r="2" fill="#10b981" opacity="0.7" />
              
              {/* Depth contours */}
              <ellipse cx="200" cy="150" rx="80" ry="60" fill="none" stroke="#3b82f6" strokeWidth="1" opacity="0.3" />
              <ellipse cx="200" cy="150" rx="120" ry="90" fill="none" stroke="#3b82f6" strokeWidth="1" opacity="0.2" />
              
              {/* Grid lines for coordinates */}
              {[...Array(5)].map((_, i) => (
                <g key={i}>
                  <line x1={80 + i * 60} y1="20" x2={80 + i * 60} y2="280" stroke="#94a3b8" strokeWidth="0.5" opacity="0.3" />
                  <line x1="60" y1={40 + i * 50} x2="380" y2={40 + i * 50} stroke="#94a3b8" strokeWidth="0.5" opacity="0.3" />
                </g>
              ))}
              
              {/* Coordinate labels */}
              <text x="80" y="15" fontSize="8" fill="#64748b" textAnchor="middle">72°E</text>
              <text x="140" y="15" fontSize="8" fill="#64748b" textAnchor="middle">74°E</text>
              <text x="200" y="15" fontSize="8" fill="#64748b" textAnchor="middle">76°E</text>
              <text x="260" y="15" fontSize="8" fill="#64748b" textAnchor="middle">78°E</text>
              
              <text x="50" y="45" fontSize="8" fill="#64748b">12°N</text>
              <text x="50" y="95" fontSize="8" fill="#64748b">10°N</text>
              <text x="50" y="145" fontSize="8" fill="#64748b">8°N</text>
              <text x="50" y="195" fontSize="8" fill="#64748b">6°N</text>
              
              {/* Data points */}
              {samplePoints.map((point) => (
                <g key={point.id}>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={hoveredPoint?.id === point.id ? "8" : "6"}
                    fill={getPointColor(point.type)}
                    stroke="white"
                    strokeWidth="2"
                    className="cursor-pointer transition-all duration-200 hover:scale-110"
                    onClick={() => setSelectedPoint(point)}
                    onMouseEnter={() => setHoveredPoint(point)}
                    onMouseLeave={() => setHoveredPoint(null)}
                  />
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="3"
                    fill="white"
                    className="pointer-events-none"
                  />
                </g>
              ))}
              
              {/* Hover tooltip */}
              {hoveredPoint && (
                <g>
                  <rect
                    x={hoveredPoint.x + 10}
                    y={hoveredPoint.y - 25}
                    width="120"
                    height="20"
                    fill="rgba(0,0,0,0.8)"
                    rx="4"
                  />
                  <text
                    x={hoveredPoint.x + 15}
                    y={hoveredPoint.y - 12}
                    fontSize="10"
                    fill="white"
                  >
                    {hoveredPoint.title}
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Selected point details */}
          {selectedPoint && (
            <div className="p-4 border rounded-lg bg-muted/50">
              <div className="flex items-center gap-2 mb-2">
                {getPointIcon(selectedPoint.type)}
                <h3 className="font-semibold">{selectedPoint.title}</h3>
                <Badge variant="outline" style={{ backgroundColor: getPointColor(selectedPoint.type), color: 'white' }}>
                  {selectedPoint.type}
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div><span className="font-medium">Latitude:</span> {selectedPoint.lat}°N</div>
                <div><span className="font-medium">Longitude:</span> {selectedPoint.lng}°E</div>
                {Object.entries(selectedPoint.data).map(([key, value]) => (
                  <div key={key}>
                    <span className="font-medium capitalize">{key}:</span> {value}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Legend */}
          <div className="flex gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              Sampling Sites
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              Species Locations
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              Research Stations
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
