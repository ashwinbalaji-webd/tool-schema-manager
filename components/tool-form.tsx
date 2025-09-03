"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Loader2, Target, Settings, Code, Globe, AlertCircle, CheckCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { SchemaEditor } from "./schema-editor"

interface ToolFormProps {
  isOpen: boolean
  onClose: () => void
  editingTool?: string | null
  tools: Record<string, any>
  intents: Array<{ id: string; name: string }>
  onSave: (toolData: any) => Promise<void>
}

export function ToolForm({ isOpen, onClose, editingTool, tools, intents, onSave }: ToolFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    intentId: "",
    status: true,
    executionType: "",
    apiPath: "",
    apiMethod: "POST",
    toolHandler: "",
    toolTemplate: "",
    schema: "",
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [isSchemaEditorOpen, setIsSchemaEditorOpen] = useState(false)

  useEffect(() => {
    if (isOpen) {
      if (editingTool && tools[editingTool]) {
        const tool = tools[editingTool]
        setFormData({
          name: tool.name,
          description: tool.description,
          intentId: tool.intent_id || "",
          status: true,
          executionType: tool.api_path ? "api" : tool.tool ? "code" : "",
          apiPath: tool.api_path || "",
          apiMethod: tool.api_method || "POST",
          toolHandler: tool.tool || "",
          toolTemplate: tool.template || "",
          schema: JSON.stringify(tool.inputSchema, null, 2),
        })
      } else {
        setFormData({
          name: "",
          description: "",
          intentId: "",
          status: true,
          executionType: "",
          apiPath: "",
          apiMethod: "POST",
          toolHandler: "",
          toolTemplate: "",
          schema: JSON.stringify(
            {
              type: "object",
              properties: {
                example_field: {
                  type: "string",
                  description: "Example field description",
                },
              },
              required: ["example_field"],
            },
            null,
            2,
          ),
        })
      }
      setError("")
      setSuccess("")
    }
  }, [isOpen, editingTool, tools])

  const handleInputChange = (name: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSchemaUpdate = (schema: string) => {
    setFormData((prev) => ({ ...prev, schema }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess("")

    try {
      const inputSchema = JSON.parse(formData.schema)
      const toolData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        input_schema: inputSchema,
        status: formData.status,
      }

      // Add execution-specific fields
      if (formData.executionType === "api" && formData.apiPath) {
        toolData.api_path = formData.apiPath.trim()
        toolData.api_method = formData.apiMethod
      } else if (formData.executionType === "code") {
        if (formData.toolHandler) toolData.tool_handler = formData.toolHandler.trim()
        if (formData.toolTemplate) toolData.template = formData.toolTemplate.trim()
      }

      if (formData.intentId) toolData.intent_id = Number.parseInt(formData.intentId)

      await onSave(toolData)
      setSuccess(editingTool ? "Tool updated successfully!" : "Tool created successfully!")

      setTimeout(() => {
        onClose()
      }, 1500)
    } catch (error: any) {
      if (error.message.includes("JSON")) {
        setError("Invalid JSON in schema editor. Please check your syntax.")
      } else {
        setError("Failed to save tool: " + error.message)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <Settings className="w-4 h-4 text-orange-600" />
              </div>
              <div>
                <DialogTitle className="text-lg font-semibold">
                  {editingTool ? "Edit Tool" : "Add New Tool"}
                </DialogTitle>
                <DialogDescription>Create a new tool for your AI agent to use</DialogDescription>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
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
              <AlertDescription className="text-green-800">{success}</AlertDescription>
            </Alert>
          )}

          {/* Basic Information */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-base">
                <div className="w-6 h-6 bg-orange-100 rounded-md flex items-center justify-center">
                  <Settings className="w-3 h-3 text-orange-600" />
                </div>
                <span>Basic Information</span>
              </CardTitle>
              <CardDescription>Define the tool name and description</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">
                  Tool Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="Enter tool name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">
                  Description <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  placeholder="Describe what this tool does"
                  rows={3}
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Intent Mapping */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-base">
                <div className="w-6 h-6 bg-purple-100 rounded-md flex items-center justify-center">
                  <Target className="w-3 h-3 text-purple-600" />
                </div>
                <span>Intent Mapping</span>
              </CardTitle>
              <CardDescription>Map this tool to an intent for automatic classification</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="intentId">Map to Intent</Label>
                <Select value={formData.intentId} onValueChange={(value) => handleInputChange("intentId", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select an intent (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No intent mapping</SelectItem>
                    {intents.map((intent) => (
                      <SelectItem key={intent.id} value={intent.id.toString()}>
                        {intent.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Status */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-base">
                <div className="w-6 h-6 bg-emerald-100 rounded-md flex items-center justify-center">
                  <CheckCircle className="w-3 h-3 text-emerald-600" />
                </div>
                <span>Status</span>
              </CardTitle>
              <CardDescription>Set the operational status for this tool</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="status">Tool Status</Label>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="status"
                    checked={formData.status}
                    onCheckedChange={(checked) => handleInputChange("status", checked)}
                  />
                  <span className="text-sm text-gray-600">
                    Active tools are available for use, inactive tools are disabled
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Execution Configuration */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-base">
                <div className="w-6 h-6 bg-blue-100 rounded-md flex items-center justify-center">
                  <Code className="w-3 h-3 text-blue-600" />
                </div>
                <span>Execution Configuration</span>
              </CardTitle>
              <CardDescription>Choose how this tool should be executed</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="executionType">Execution Type</Label>
                <Select
                  value={formData.executionType}
                  onValueChange={(value) => handleInputChange("executionType", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select execution type (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No execution type</SelectItem>
                    <SelectItem value="api">
                      <div className="flex items-center space-x-2">
                        <Globe className="w-4 h-4" />
                        <span>API Endpoint</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="code">
                      <div className="flex items-center space-x-2">
                        <Code className="w-4 h-4" />
                        <span>Code Function</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* API Configuration */}
              {formData.executionType === "api" && (
                <div className="space-y-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center space-x-2 mb-2">
                    <Globe className="w-4 h-4 text-blue-600" />
                    <Badge variant="secondary">API Configuration</Badge>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="apiPath">API Endpoint Path</Label>
                    <Input
                      id="apiPath"
                      value={formData.apiPath}
                      onChange={(e) => handleInputChange("apiPath", e.target.value)}
                      placeholder="e.g., /api/v1/flight/book"
                    />
                    <p className="text-sm text-muted-foreground">Full API endpoint path for this tool</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="apiMethod">HTTP Method</Label>
                    <Select value={formData.apiMethod} onValueChange={(value) => handleInputChange("apiMethod", value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="POST">POST</SelectItem>
                        <SelectItem value="GET">GET</SelectItem>
                        <SelectItem value="PUT">PUT</SelectItem>
                        <SelectItem value="DELETE">DELETE</SelectItem>
                        <SelectItem value="PATCH">PATCH</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* Code Configuration */}
              {formData.executionType === "code" && (
                <div className="space-y-4 p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center space-x-2 mb-2">
                    <Code className="w-4 h-4 text-green-600" />
                    <Badge variant="secondary">Code Configuration</Badge>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="toolHandler">Function Name</Label>
                    <Input
                      id="toolHandler"
                      value={formData.toolHandler}
                      onChange={(e) => handleInputChange("toolHandler", e.target.value)}
                      placeholder="e.g., handle_flight_booking_request"
                    />
                    <p className="text-sm text-muted-foreground">Python function name that handles this tool</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="toolTemplate">Template Name</Label>
                    <Input
                      id="toolTemplate"
                      value={formData.toolTemplate}
                      onChange={(e) => handleInputChange("toolTemplate", e.target.value)}
                      placeholder="e.g., flight_booking_request"
                    />
                    <p className="text-sm text-muted-foreground">Template identifier for this tool (optional)</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Input Schema */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-base">
                <div className="w-6 h-6 bg-indigo-100 rounded-md flex items-center justify-center">
                  <Code className="w-3 h-3 text-indigo-600" />
                </div>
                <span>Input Schema</span>
              </CardTitle>
              <CardDescription>Define the structure for tool inputs</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Schema Format:</Label>
                  <Select value="JSON" disabled>
                    <SelectTrigger className="w-24 mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="JSON">JSON</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsSchemaEditorOpen(true)}
                  className="flex items-center space-x-2"
                >
                  <Code className="w-4 h-4" />
                  <span>Open Schema Editor</span>
                </Button>
              </div>

              <div className="space-y-2">
                <Label>
                  Schema Preview (JSON) <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Textarea
                    value={formData.schema}
                    onChange={(e) => handleInputChange("schema", e.target.value)}
                    className="font-mono text-sm min-h-[120px] bg-gray-50"
                    placeholder="Schema preview - click 'Open Schema Editor' for full editing experience"
                    readOnly
                  />
                  <div className="absolute top-2 right-2 text-xs text-gray-500 bg-white px-2 py-1 rounded border">
                    {formData.schema.split("\n").length} Lines
                  </div>
                </div>
                <p className="text-xs text-gray-500">
                  Define the structure - click "Open Schema Editor" for full editing experience
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Form Actions */}
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="bg-orange-600 hover:bg-orange-700">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {editingTool ? "Updating..." : "Creating..."}
                </>
              ) : editingTool ? (
                "Update Tool"
              ) : (
                "Create Tool"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
      {/* Schema Editor */}
      <SchemaEditor
        isOpen={isSchemaEditorOpen}
        onClose={() => setIsSchemaEditorOpen(false)}
        title={formData.name || "New Tool"}
        initialSchema={formData.schema}
        onSave={handleSchemaUpdate}
        mode="tool"
      />
    </Dialog>
  )
}
