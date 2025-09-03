"use client"

import type React from "react"
import { useState } from "react"
import { Loader2, Upload, FileText, AlertCircle, CheckCircle, Download, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface ImportModalProps {
  isOpen: boolean
  onClose: () => void
  onImport: (toolsData: any, replaceExisting: boolean) => Promise<any>
}

export function ImportModal({ isOpen, onClose, onImport }: ImportModalProps) {
  const [formData, setFormData] = useState({
    format: "array",
    replaceExisting: false,
    jsonContent: "",
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleInputChange = (name: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const content = e.target?.result as string
          JSON.parse(content) // Validate JSON
          setFormData((prev) => ({ ...prev, jsonContent: content }))
          setError("")
        } catch (error: any) {
          setError("Invalid JSON file: " + error.message)
        }
      }
      reader.readAsText(file)
    }
  }

  const getImportExample = () => {
    if (formData.format === "array") {
      return `[
  {
    "name": "flight_booking",
    "description": "Books flight tickets",
    "input_schema": {
      "type": "object",
      "properties": {
        "origin": { "type": "string", "description": "Origin airport" },
        "destination": { "type": "string", "description": "Destination airport" }
      },
      "required": ["origin", "destination"]
    }
  }
]`
    } else {
      return `{
  "flight_booking": {
    "name": "flight_booking",
    "description": "Books flight tickets",
    "inputSchema": {
      "type": "object",
      "properties": {
        "origin": { "type": "string", "description": "Origin airport" },
        "destination": { "type": "string", "description": "Destination airport" }
      },
      "required": ["origin", "destination"]
    }
  }
}`
    }
  }

  const handleImport = async () => {
    if (!formData.jsonContent.trim()) {
      setError("Please provide JSON content to import")
      return
    }

    setLoading(true)
    setError("")
    setSuccess("")

    try {
      let toolsData
      try {
        toolsData = JSON.parse(formData.jsonContent)
      } catch (parseError) {
        throw new Error("Invalid JSON format. Please check your syntax.")
      }

      const result = await onImport(toolsData, formData.replaceExisting)

      let message = `Import completed successfully!\n`
      message += `✅ Imported: ${result.imported} tools\n`
      if (result.skipped > 0) {
        message += `⏭️ Skipped: ${result.skipped} existing tools\n`
      }
      if (result.total_processed) {
        message += `📊 Total processed: ${result.total_processed} tools\n`
      }
      if (result.errors && result.errors.length > 0) {
        message += `❌ Errors: ${result.errors.length}\n\nError details:\n${result.errors.join("\n")}`
      }

      setSuccess(message)

      // Auto-close modal after success (only if no errors)
      if (!result.errors || result.errors.length === 0) {
        setTimeout(() => {
          handleClose()
        }, 3000)
      }
    } catch (error: any) {
      let errorMessage = "Failed to import tools: " + error.message

      if (error.message.includes("JSON")) {
        errorMessage = "Invalid JSON format. Please check your syntax."
      } else if (error.message.includes("Missing required fields")) {
        errorMessage = "Some tools are missing required fields (name, description, inputSchema)."
      }

      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setFormData({
      format: "array",
      replaceExisting: false,
      jsonContent: "",
    })
    setError("")
    setSuccess("")
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Upload className="w-5 h-5 text-blue-600" />
            <span>Import Tools Schema</span>
          </DialogTitle>
          <DialogDescription>Import multiple tools from JSON data</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status Messages */}
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="border-green-200 bg-green-50">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800 whitespace-pre-line">{success}</AlertDescription>
            </Alert>
          )}

          {/* Import Configuration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-lg">
                <Settings className="w-5 h-5 text-orange-600" />
                <span>Import Configuration</span>
              </CardTitle>
              <CardDescription>Configure how the import should be processed</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="format">Import Format</Label>
                <Select value={formData.format} onValueChange={(value) => handleInputChange("format", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="array">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4" />
                        <span>Array Format (Multiple Tools) - Recommended</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="object">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4" />
                        <span>Object Format (Legacy)</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground">Choose the format that matches your data structure</p>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="replaceExisting"
                  checked={formData.replaceExisting}
                  onCheckedChange={(checked) => handleInputChange("replaceExisting", checked as boolean)}
                />
                <Label htmlFor="replaceExisting" className="text-sm font-normal">
                  Replace existing tools with same names
                </Label>
              </div>
            </CardContent>
          </Card>

          {/* Import Data */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-lg">
                <Download className="w-5 h-5 text-green-600" />
                <span>Import Data</span>
              </CardTitle>
              <CardDescription>Upload a file or paste JSON data directly</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="file" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="file">Upload File</TabsTrigger>
                  <TabsTrigger value="paste">Paste JSON</TabsTrigger>
                </TabsList>

                <TabsContent value="file" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="importFile">Upload JSON file</Label>
                    <Input id="importFile" type="file" accept=".json" onChange={handleFileChange} />
                    <p className="text-sm text-muted-foreground">Select a JSON file containing your tools data</p>
                  </div>
                </TabsContent>

                <TabsContent value="paste" className="space-y-4">
                  <div className="space-y-2">
                    <Label>JSON Content</Label>
                    <Textarea
                      value={formData.jsonContent || getImportExample()}
                      onChange={(e) => handleInputChange("jsonContent", e.target.value)}
                      className="font-mono text-sm min-h-[300px]"
                      placeholder="Paste your JSON data here..."
                    />
                    <div className="flex items-start space-x-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <FileText className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm text-blue-800">
                        <p className="font-medium mb-1">
                          Example format:{" "}
                          <Badge variant="secondary">{formData.format === "array" ? "Array" : "Object"}</Badge>
                        </p>
                        <p className="text-xs">
                          {formData.format === "array"
                            ? "Array of tool objects with standard properties"
                            : "Object with tool names as keys (legacy format)"}
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Form Actions */}
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button onClick={handleImport} disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Importing...
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" />
                  Import Tools
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
