"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageSquare, Send, Bot, User } from "lucide-react"

interface Message {
  id: number
  type: "user" | "bot"
  content: string
  timestamp: Date
}

const sampleMessages: Message[] = [
  {
    id: 1,
    type: "bot",
    content:
      "Hello! I can help you analyze your marine data. Ask me about species trends, data patterns, or upload guidance.",
    timestamp: new Date(),
  },
]

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>(sampleMessages)
  const [inputValue, setInputValue] = useState("")

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        type: "bot",
        content: getBotResponse(inputValue),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botResponse])
    }, 1000)
  }

  const getBotResponse = (input: string): string => {
    const lowerInput = input.toLowerCase()

    if (lowerInput.includes("sardine") && lowerInput.includes("trend")) {
      return "Sardinella longiceps shows strong seasonal patterns: peak abundance of 201 specimens in May, declining to 132 in February. The species correlates positively with temperature (r=0.73) and shows highest concentrations in coastal waters (10.5°N, 76.2°E). Trend suggests healthy population with temperature-driven migration patterns."
    }

    if (lowerInput.includes("arabian sea") || lowerInput.includes("2021") || lowerInput.includes("2023")) {
      return "Arabian Sea data (2021-2023): Average species abundance increased 23% from 145 to 178 specimens. Temperature rose 1.2°C (22.1°C to 24.8°C). Key species: Sardinella longiceps (dominant), Thunnus albacares (increasing), Katsuwonus pelamis (stable). Biodiversity hotspot identified at 10.5°N, 76.2°E."
    }

    if (lowerInput.includes("correlation") || lowerInput.includes("temperature")) {
      return "Strong correlations detected: Temperature vs Species Abundance (r=0.73, p<0.01), Temperature vs Depth (r=-0.68), Salinity vs Abundance (r=-0.45). Temperature appears to be the primary driver of species distribution. Optimal range: 24-25°C for maximum abundance."
    }

    if (lowerInput.includes("hotspot") || lowerInput.includes("map") || lowerInput.includes("location")) {
      return "Biodiversity hotspots identified: 1) Arabian Sea coastal (10.5°N, 76.2°E) - 145 specimens, 2) Continental Shelf (9.7°N, 76.8°E) - 89 specimens, 3) Deep Waters (11.2°N, 75.4°E) - 67 specimens. Highest diversity in shallow coastal waters with moderate temperatures."
    }

    if (lowerInput.includes("report") || lowerInput.includes("export") || lowerInput.includes("download")) {
      return "Available exports: 1) Species trend reports (PDF/CSV), 2) Spatial distribution maps (PNG/SVG), 3) Correlation analysis (Excel), 4) Raw datasets (CSV/FASTA), 5) Summary dashboards (PDF). Use the download buttons in each section or ask for specific report types."
    }

    if (lowerInput.includes("policy") || lowerInput.includes("management") || lowerInput.includes("conservation")) {
      return "Policy recommendations based on data: 1) Protect coastal breeding areas (10-11°N), 2) Monitor temperature increases >25°C, 3) Establish seasonal fishing quotas (peak: Apr-Jun), 4) Focus conservation on Sardinella longiceps corridors. Current abundance levels suggest sustainable populations with climate monitoring needed."
    }

    if (lowerInput.includes("species") || lowerInput.includes("fish")) {
      return "Based on your uploaded data, I found 5 species: Sardinella longiceps (145 specimens), Thunnus albacares (89), Katsuwonus pelamis (67), Scomber japonicus (45), and Auxis thazard (32). The highest abundance is in coastal areas."
    }

    if (lowerInput.includes("temperature") || lowerInput.includes("ocean")) {
      return "Ocean temperature data shows a seasonal trend from 17.8°C in February to 24.1°C in June. Average salinity is 34.6‰. This indicates typical tropical marine conditions."
    }

    if (lowerInput.includes("upload") || lowerInput.includes("file")) {
      return "You can upload 4 types of data: 1) Oceanographic CSV (temp, salinity, depth), 2) Fish survey CSV (species, abundance), 3) Otolith images (JPG/PNG), 4) eDNA sequences (FASTA). Drag and drop or use the upload buttons."
    }

    return "I can help you with species analysis, data visualization, upload guidance, and trend identification. What would you like to know about your marine data?"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          AI Assistant
        </CardTitle>
        <CardDescription>Ask questions about your marine data and get insights</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ScrollArea className="h-64 w-full border rounded-lg p-3">
          <div className="space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`flex gap-2 max-w-[80%] ${message.type === "user" ? "flex-row-reverse" : "flex-row"}`}>
                  <div className="p-1.5 bg-primary/10 rounded-full flex-shrink-0">
                    {message.type === "user" ? (
                      <User className="h-3 w-3 text-primary" />
                    ) : (
                      <Bot className="h-3 w-3 text-primary" />
                    )}
                  </div>
                  <div
                    className={`p-2 rounded-lg text-sm ${
                      message.type === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="flex gap-2">
          <Input
            placeholder="Ask about your marine data..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            className="flex-1"
          />
          <Button onClick={handleSendMessage} size="sm">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
