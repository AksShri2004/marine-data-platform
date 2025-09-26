"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart3 } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

const sampleOceanData = [
  { month: "Jan", temperature: 26.2, salinity: 36.1, depth: 45, rainfall: 12 },
  { month: "Feb", temperature: 27.1, salinity: 36.3, depth: 42, rainfall: 8 },
  { month: "Mar", temperature: 28.5, salinity: 35.9, depth: 38, rainfall: 15 },
  { month: "Apr", temperature: 29.8, salinity: 35.7, depth: 35, rainfall: 45 },
  { month: "May", temperature: 30.2, salinity: 35.4, depth: 32, rainfall: 125 },
  { month: "Jun", temperature: 28.9, salinity: 34.8, depth: 28, rainfall: 285 },
]

const sampleSpeciesData = [
  { species: "Oil Sardine", count: 2145, trend: "+12%" },
  { species: "Indian Mackerel", count: 1289, trend: "-8%" },
  { species: "Skipjack Tuna", count: 867, trend: "+25%" },
  { species: "Yellowfin Tuna", count: 445, trend: "+5%" },
  { species: "Anchovies", count: 1832, trend: "-15%" },
]

export function DataVisualization() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-primary" />
          Monsoon Impact Analysis
        </CardTitle>
        <CardDescription>Arabian Sea environmental data showing monsoon effects on marine ecosystems</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Ocean Temperature Trends */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium">Monsoon Season Trends</h3>
              <Select defaultValue="temperature">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="temperature">Temperature</SelectItem>
                  <SelectItem value="salinity">Salinity</SelectItem>
                  <SelectItem value="rainfall">Rainfall</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sampleOceanData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="temperature" stroke="hsl(var(--primary))" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Species Distribution */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium">Key Species During Monsoon</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sampleSpeciesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="species" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="hsl(var(--secondary))" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-card rounded-lg border">
            <div className="text-2xl font-bold text-primary">28.9°C</div>
            <div className="text-xs text-muted-foreground">June Avg Temp</div>
          </div>
          <div className="text-center p-3 bg-card rounded-lg border">
            <div className="text-2xl font-bold text-secondary">34.8‰</div>
            <div className="text-xs text-muted-foreground">Monsoon Salinity</div>
          </div>
          <div className="text-center p-3 bg-card rounded-lg border">
            <div className="text-2xl font-bold text-accent">6,578</div>
            <div className="text-xs text-muted-foreground">Fish Sampled</div>
          </div>
          <div className="text-center p-3 bg-card rounded-lg border">
            <div className="text-2xl font-bold text-chart-3">285mm</div>
            <div className="text-xs text-muted-foreground">June Rainfall</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
