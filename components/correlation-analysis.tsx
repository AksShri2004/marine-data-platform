"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Download, BarChart3, Zap } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
} from "recharts"

interface CorrelationData {
  date: string
  species_abundance: number
  temperature: number
  salinity: number
  depth: number
}

const correlationData: CorrelationData[] = [
  { date: "2023-01", species_abundance: 145, temperature: 22.1, salinity: 34.2, depth: 45 },
  { date: "2023-02", species_abundance: 132, temperature: 21.8, salinity: 34.4, depth: 48 },
  { date: "2023-03", species_abundance: 167, temperature: 23.2, salinity: 34.1, depth: 42 },
  { date: "2023-04", species_abundance: 189, temperature: 24.5, salinity: 33.9, depth: 38 },
  { date: "2023-05", species_abundance: 201, temperature: 25.1, salinity: 33.7, depth: 35 },
  { date: "2023-06", species_abundance: 178, temperature: 24.8, salinity: 33.8, depth: 37 },
  { date: "2023-07", species_abundance: 156, temperature: 24.2, salinity: 34.0, depth: 41 },
  { date: "2023-08", species_abundance: 143, temperature: 23.6, salinity: 34.2, depth: 44 },
]

export function CorrelationAnalysis() {
  const [xVariable, setXVariable] = useState<string>("temperature")
  const [yVariable, setYVariable] = useState<string>("species_abundance")
  const [analysisType, setAnalysisType] = useState<string>("scatter")

  const variables = [
    { value: "species_abundance", label: "Species Abundance", unit: "specimens" },
    { value: "temperature", label: "Temperature", unit: "°C" },
    { value: "salinity", label: "Salinity", unit: "‰" },
    { value: "depth", label: "Depth", unit: "m" },
  ]

  const getVariableLabel = (key: string) => {
    const variable = variables.find((v) => v.value === key)
    return variable ? variable.label : key
  }

  const getVariableUnit = (key: string) => {
    const variable = variables.find((v) => v.value === key)
    return variable ? variable.unit : ""
  }

  // Calculate correlation coefficient
  const calculateCorrelation = () => {
    const xValues = correlationData.map((d) => d[xVariable as keyof CorrelationData] as number)
    const yValues = correlationData.map((d) => d[yVariable as keyof CorrelationData] as number)

    const n = xValues.length
    const sumX = xValues.reduce((a, b) => a + b, 0)
    const sumY = yValues.reduce((a, b) => a + b, 0)
    const sumXY = xValues.reduce((sum, x, i) => sum + x * yValues[i], 0)
    const sumX2 = xValues.reduce((sum, x) => sum + x * x, 0)
    const sumY2 = yValues.reduce((sum, y) => sum + y * y, 0)

    const correlation = (n * sumXY - sumX * sumY) / Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY))

    return correlation
  }

  const correlation = calculateCorrelation()
  const correlationStrength = Math.abs(correlation) > 0.7 ? "Strong" : Math.abs(correlation) > 0.4 ? "Moderate" : "Weak"

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          Cross-Domain Correlation Analysis
        </CardTitle>
        <CardDescription>Explore relationships between environmental factors and species abundance</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Controls */}
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">X-Axis:</span>
            <Select value={xVariable} onValueChange={setXVariable}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {variables.map((variable) => (
                  <SelectItem key={variable.value} value={variable.value}>
                    {variable.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Y-Axis:</span>
            <Select value={yVariable} onValueChange={setYVariable}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {variables.map((variable) => (
                  <SelectItem key={variable.value} value={variable.value}>
                    {variable.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
            <Select value={analysisType} onValueChange={setAnalysisType}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="scatter">Scatter Plot</SelectItem>
                <SelectItem value="trend">Trend Lines</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Analysis
          </Button>
        </div>

        {/* Correlation Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{correlation.toFixed(3)}</div>
            <div className="text-sm text-muted-foreground">Correlation Coefficient</div>
          </div>
          <div className="text-center">
            <Badge
              variant={
                correlationStrength === "Strong"
                  ? "default"
                  : correlationStrength === "Moderate"
                    ? "secondary"
                    : "outline"
              }
            >
              {correlationStrength}
            </Badge>
            <div className="text-sm text-muted-foreground mt-1">Relationship Strength</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{(correlation * correlation * 100).toFixed(1)}%</div>
            <div className="text-sm text-muted-foreground">Variance Explained</div>
          </div>
        </div>

        {/* Visualization */}
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            {analysisType === "scatter" ? (
              <ScatterChart data={correlationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey={xVariable} name={getVariableLabel(xVariable)} unit={getVariableUnit(xVariable)} />
                <YAxis dataKey={yVariable} name={getVariableLabel(yVariable)} unit={getVariableUnit(yVariable)} />
                <Tooltip
                  formatter={(value, name) => [
                    `${value} ${getVariableUnit(name as string)}`,
                    getVariableLabel(name as string),
                  ]}
                />
                <Scatter dataKey={yVariable} fill="hsl(var(--primary))" />
              </ScatterChart>
            ) : (
              <LineChart data={correlationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey={xVariable}
                  stroke="hsl(var(--primary))"
                  name={getVariableLabel(xVariable)}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey={yVariable}
                  stroke="hsl(var(--secondary))"
                  name={getVariableLabel(yVariable)}
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Insights */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-primary" />
            <span className="font-medium">Key Insights:</span>
          </div>
          <div className="text-sm text-muted-foreground space-y-1">
            {correlation > 0.5 && (
              <div>
                • Strong positive correlation detected - as {getVariableLabel(xVariable).toLowerCase()} increases,{" "}
                {getVariableLabel(yVariable).toLowerCase()} tends to increase
              </div>
            )}
            {correlation < -0.5 && (
              <div>
                • Strong negative correlation detected - as {getVariableLabel(xVariable).toLowerCase()} increases,{" "}
                {getVariableLabel(yVariable).toLowerCase()} tends to decrease
              </div>
            )}
            {Math.abs(correlation) < 0.3 && (
              <div>• Weak correlation suggests these variables may be independent or influenced by other factors</div>
            )}
            <div>
              • This relationship explains {(correlation * correlation * 100).toFixed(1)}% of the variance in the data
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
