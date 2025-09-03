"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Loader2, Target, AlertCircle, CheckCircle, Lightbulb, Code, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SchemaEditor } from "./schema-editor"

interface IntentFormProps {
  isOpen: boolean
  onClose: () => void
  editingIntent?: string | null
  intents?: Record<string, any>
  onSave: (intentData: any) => Promise<void>
}

export function IntentForm({ isOpen, onClose, editingIntent, intents, onSave }: IntentFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    examples: "",
    schemaFormat: "JSON",
    entitiesSchema: "",
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [isSchemaEditorOpen, setIsSchemaEditorOpen] = useState(false)
  const [exampleCount, setExampleCount] = useState(0)

  useEffect(() => {
    if (isOpen) {
      if (editingIntent && intents?.[editingIntent]) {
        const intent = intents[editingIntent]
        setFormData({
          name: intent.name || "",
          description: intent.description || "",
          examples: intent.examples?.join("\n") || "",
          schemaFormat: "JSON",
          entitiesSchema: intent.entitiesSchema
            ? JSON.stringify(intent.entitiesSchema, null, 2)
            : JSON.stringify(
                {
                  pnr: {
                    type: "string",
                    description: "Passenger Name Record identifier",
                    required: true,
                  },
                  booking_id: {
                    type: "string",
                    description: "Unique booking identifier",
                    required: false,
                  },
                },
                null,
                2,
              ),
        })
      } else {
        setFormData({
          name: "",
          description: "",
          examples: "",
          schemaFormat: "JSON",
          entitiesSchema: JSON.stringify(
            {
              pnr: {
                type: "string",
                description: "Passenger Name Record identifier",
                required: true,
              },
              booking_id: {
                type: "string",
                description: "Unique booking identifier",
                required: false,
              },
            },
            null,
            2,
          ),
        })
      }
      setError("")
      setSuccess("")
    }
  }, [isOpen, editingIntent, intents])

  useEffect(() => {
    const examples = formData.examples.split("\n").filter((ex) => ex.trim()).length
    setExampleCount(examples)
  }, [formData.examples])

  const handleInputChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSchemaUpdate = (schema: string) => {
    setFormData((prev) => ({ ...prev, entitiesSchema: schema }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess("")

    try {
      const examples = formData.examples
        .split("\n")
        .map((ex) => ex.trim())
        .filter((ex) => ex)

      let entitiesSchema = null
      if (formData.entitiesSchema.trim()) {
        try {
          entitiesSchema = JSON.parse(formData.entitiesSchema)
        } catch {
          throw new Error("Invalid JSON in entities schema")
        }
      }

      const intentData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        examples: examples,
        entitiesSchema: entitiesSchema,
      }

      await onSave(intentData)
      setSuccess(editingIntent ? "Intent updated successfully!" : "Intent created successfully!")

      setTimeout(() => {
        onClose()
      }, 1500)
    } catch (error: any) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Target className="w-4 h-4 text-indigo-600" />
                </div>
                <div>
                  <DialogTitle className="text-lg font-semibold">
                    {editingIntent ? "Edit Intent" : "Create New Intent"}
                  </DialogTitle>
                  <DialogDescription>Define a new intent for automatic tool classification</DialogDescription>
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
                  <div className="w-6 h-6 bg-indigo-100 rounded-md flex items-center justify-center">
                    <Target className="w-3 h-3 text-indigo-600" />
                  </div>
                  <span>Basic Information</span>
                </CardTitle>
                <CardDescription>Define the intent name and description</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Intent Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="e.g. Booking Management"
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
                    placeholder="Describe what this intent covers..."
                    rows={3}
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Training Examples */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-base">
                  <div className="w-6 h-6 bg-emerald-100 rounded-md flex items-center justify-center">
                    <Lightbulb className="w-3 h-3 text-emerald-600" />
                  </div>
                  <span>Training Examples</span>
                </CardTitle>
                <CardDescription>Provide at least 3 example phrases (one per line)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="examples">Examples (Optional)</Label>
                  <Textarea
                    id="examples"
                    value={formData.examples}
                    onChange={(e) => handleInputChange("examples", e.target.value)}
                    placeholder="I want to cancel my booking&#10;Can you help me modify my reservation&#10;How do I change my flight details"
                    rows={6}
                    className="font-mono text-sm"
                  />
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500">Current examples: {exampleCount}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Entities Schema */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-base">
                  <div className="w-6 h-6 bg-purple-100 rounded-md flex items-center justify-center">
                    <Code className="w-3 h-3 text-purple-600" />
                  </div>
                  <span>Entities Schema (Optional)</span>
                </CardTitle>
                <CardDescription>Define entities that can be extracted from user input for this intent</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Schema Format:</Label>
                    <Select
                      value={formData.schemaFormat}
                      onValueChange={(value) => handleInputChange("schemaFormat", value)}
                    >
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
                  <Label htmlFor="entitiesSchema">Entities Schema (JSON)</Label>
                  <div className="relative">
                    <Textarea
                      id="entitiesSchema"
                      value={formData.entitiesSchema}
                      onChange={(e) => handleInputChange("entitiesSchema", e.target.value)}
                      placeholder="Schema preview - click 'Open Schema Editor' for full editing experience"
                      className="font-mono text-sm min-h-[120px] bg-gray-50"
                      readOnly
                    />
                    <div className="absolute top-2 right-2 text-xs text-gray-500 bg-white px-2 py-1 rounded border">
                      1 Lines
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">
                    Define entities that can be extracted from user input. Each entity should have a type and
                    description.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Form Actions */}
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading} className="bg-indigo-600 hover:bg-indigo-700">
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {editingIntent ? "Updating..." : "Creating..."}
                  </>
                ) : editingIntent ? (
                  "Update Intent"
                ) : (
                  "Create Intent"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Schema Editor */}
      <SchemaEditor
        isOpen={isSchemaEditorOpen}
        onClose={() => setIsSchemaEditorOpen(false)}
        title={formData.name || "New Intent"}
        initialSchema={formData.entitiesSchema}
        onSave={handleSchemaUpdate}
        mode="intent"
      />
    </>
  )
}
