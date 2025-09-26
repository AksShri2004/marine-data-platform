"use client"

import type React from "react"

import { useCallback, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Upload } from "lucide-react"

interface FileUploadZoneProps {
  accept: string
  onFileUpload: (files: FileList | null) => void
  title: string
  description: string
  icon: React.ReactNode
}

export function FileUploadZone({ accept, onFileUpload, title, description, icon }: FileUploadZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragOver(false)
      onFileUpload(e.dataTransfer.files)
    },
    [onFileUpload],
  )

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onFileUpload(e.target.files)
    },
    [onFileUpload],
  )

  return (
    <Card
      className={`border-2 border-dashed transition-colors ${
        isDragOver ? "border-primary bg-primary/5" : "border-border"
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <CardContent className="flex flex-col items-center justify-center p-8 text-center">
        <div className="mb-4">{icon}</div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground mb-4">{description}</p>
        <div className="flex flex-col sm:flex-row gap-2 items-center">
          <Button variant="outline" className="relative bg-transparent">
            <Upload className="h-4 w-4 mr-2" />
            Choose Files
            <Input
              type="file"
              accept={accept}
              multiple
              onChange={handleFileSelect}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </Button>
          <span className="text-xs text-muted-foreground">or drag and drop files here</span>
        </div>
      </CardContent>
    </Card>
  )
}
