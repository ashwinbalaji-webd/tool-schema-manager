"use client"

import { useState, useEffect } from "react"
import { X, Copy, Download, RotateCcw, CheckCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"

interface SchemaEditorProps {
  isOpen: boolean
  onClose: () => void
  title: string
  initialSchema: string
  onSave: (schema: string) => void
  mode: "tool" | "intent"
}

export function SchemaEditor({ isOpen, onClose, title, initialSchema, onSave, mode }: SchemaEditorProps) {
  const [schema, setSchema] = useState(initialSchema)
  const [format, setFormat] = useState("JSON")
  const [isValid, setIsValid] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    setSchema(initialSchema)
  }, [initialSchema])

  useEffect(() => {
    try {
      if (schema.trim()) {
        JSON.parse(schema)
        setIsValid(true)
        setError("")
      } else {
        setIsValid(true)
        setError("")
      }
    } catch (e) {
      setIsValid(false)
      setError(e instanceof Error ? e.message : "Invalid JSON")
    }
  }, [schema])

  const handleSave = () => {
    if (isValid) {
      onSave(schema)
      onClose()
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(schema)
  }

  const handleDownload = () => {
    const blob = new Blob([schema], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${title.toLowerCase().replace(/\s+/g, "-")}-schema.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleEmptySchema = () => {
    const emptySchema =
      mode === "tool"
        ? `{
  "type": "object",
  "properties": {
    "example_field": {
      "type": "string",
      "description": "Example field description"
    }
  },
  "required": ["example_field"]
}`
        : `{
  "pnr": {
    "type": "string",
    "description": "Passenger Name Record identifier",
    "required": true
  },
  "booking_id": {
    "type": "string", 
    "description": "Unique booking identifier",
    "required": false
  }
}`
    setSchema(emptySchema)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b bg-gray-50">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span>&lt;/&gt;</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Entities Schema Editor - {title}</h1>
            <p className="text-sm text-gray-600">
              Edit your {mode === "tool" ? "tool's input" : "intent's entities"} schema in JSON format
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium">Format:</span>
            <Select value={format} onValueChange={setFormat}>
              <SelectTrigger className="w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="JSON">JSON</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {isValid && schema.trim() && (
            <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">
              <CheckCircle className="w-3 h-3 mr-1" />
              Valid Schema
            </Badge>
          )}

          {!isValid && (
            <Badge variant="destructive">
              <AlertCircle className="w-3 h-3 mr-1" />
              Invalid Schema
            </Badge>
          )}

          <Button variant="outline" size="sm" onClick={handleEmptySchema}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Empty Schema
          </Button>

          <Button variant="outline" size="sm" onClick={onClose}>
            <X className="w-4 h-4 mr-2" />
            Back to Form
          </Button>

          <Button
            onClick={handleSave}
            disabled={!isValid}
            className={mode === "tool" ? "bg-orange-600 hover:bg-orange-700" : "bg-indigo-600 hover:bg-indigo-700"}
          >
            {mode === "tool" ? "Create Tool" : "Update Intent"}
          </Button>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 flex">
        <div className="flex-1 relative">
          <Textarea
            value={schema}
            onChange={(e) => setSchema(e.target.value)}
            className="w-full h-full resize-none border-0 rounded-none font-mono text-sm leading-6 p-4"
            style={{ minHeight: "calc(100vh - 120px)" }}
            placeholder="Enter your JSON schema here..."
          />

          {/* Line numbers overlay */}
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gray-50 border-r border-gray-200 pointer-events-none">
            <div className="p-4 font-mono text-sm text-gray-400 leading-6">
              {schema.split("\n").map((_, index) => (
                <div key={index} className="text-right pr-2">
                  {index + 1}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between p-4 border-t bg-gray-50">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-sm text-gray-600">
              Ln: {schema.split("\n").length} Characters: {schema.length}
            </span>
          </div>
          <div className="text-sm text-gray-600">Format: {format}</div>
          {!isValid && error && <div className="text-sm text-red-600">Error: {error}</div>}
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={handleCopy}>
            <Copy className="w-4 h-4 mr-2" />
            Copy
          </Button>
          <Button variant="outline" size="sm" onClick={handleDownload}>
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
          <Button
            onClick={handleSave}
            disabled={!isValid}
            className={mode === "tool" ? "bg-orange-600 hover:bg-orange-700" : "bg-indigo-600 hover:bg-indigo-700"}
          >
            {mode === "tool" ? "Create Tool" : "Update Intent"}
          </Button>
        </div>
      </div>
    </div>
  )
}
