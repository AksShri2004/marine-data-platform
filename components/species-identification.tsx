"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Eye, Dna } from "lucide-react"

const sampleIdentifications = [
  {
    id: 1,
    type: "otolith",
    filename: "otolith_sample_01.jpg",
    species: "Sardinella longiceps",
    confidence: 94.2,
    method: "Image Analysis",
  },
  {
    id: 2,
    type: "edna",
    filename: "sample_seq_03.fasta",
    species: "Thunnus albacares",
    confidence: 87.6,
    method: "DNA Matching",
  },
  {
    id: 3,
    type: "otolith",
    filename: "otolith_sample_02.jpg",
    species: "Katsuwonus pelamis",
    confidence: 91.8,
    method: "Image Analysis",
  },
]

export function SpeciesIdentification() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Eye className="h-5 w-5 text-primary" />
          AI Species Identification
        </CardTitle>
        <CardDescription>Automated species identification from otolith images and eDNA sequences</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {sampleIdentifications.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                {item.type === "otolith" ? (
                  <Eye className="h-4 w-4 text-primary" />
                ) : (
                  <Dna className="h-4 w-4 text-primary" />
                )}
              </div>
              <div>
                <p className="font-medium text-sm">{item.species}</p>
                <p className="text-xs text-muted-foreground">{item.filename}</p>
              </div>
            </div>
            <div className="text-right space-y-1">
              <Badge variant={item.confidence > 90 ? "default" : "secondary"}>{item.confidence}% confidence</Badge>
              <p className="text-xs text-muted-foreground">{item.method}</p>
            </div>
          </div>
        ))}

        {sampleIdentifications.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Eye className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No species identified yet</p>
            <p className="text-xs">Upload otolith images or eDNA sequences to get started</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
