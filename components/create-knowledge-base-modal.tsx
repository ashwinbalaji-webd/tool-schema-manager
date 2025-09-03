"use client"

import type React from "react"

import { useState } from "react"
import { Lock, ChevronDown } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"

interface CreateKnowledgeBaseModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (data: any) => Promise<void>
}

export function CreateKnowledgeBaseModal({ isOpen, onClose, onSave }: CreateKnowledgeBaseModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    visibility: "private",
    selectedGroups: [] as string[],
  })
  const [loading, setLoading] = useState(false)

  const handleInputChange = (name: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await onSave(formData)
      onClose()
      setFormData({ name: "", description: "", visibility: "private", selectedGroups: [] })
    } catch (error) {
      console.error("Failed to create knowledge base:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-gray-900">Create a knowledge base</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">What are you working on?</Label>
              <Input
                placeholder="Name your knowledge base"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="border-gray-200 focus:border-indigo-500 focus:ring-indigo-500"
                required
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">What are you trying to achieve?</Label>
              <Textarea
                placeholder="Describe your knowledge base and objectives"
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                className="border-gray-200 focus:border-indigo-500 focus:ring-indigo-500 min-h-[100px]"
                required
              />
            </div>
          </div>

          {/* Visibility Settings */}
          <div className="space-y-4">
            <div className="space-y-3">
              <Label className="text-sm font-medium text-gray-700">Visibility</Label>
              <Card className="border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Lock className="w-5 h-5 text-gray-600" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-gray-900">Private</span>
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        Only select users and groups with permission can access
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">Groups</Label>
              <Select>
                <SelectTrigger className="border-gray-200 focus:border-indigo-500 focus:ring-indigo-500">
                  <SelectValue placeholder="Select a group" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dba">DBA</SelectItem>
                  <SelectItem value="user">User</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-gray-500">No groups with access, add a group to grant access</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="border-gray-200 hover:bg-gray-50 bg-transparent"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-orange-500 hover:bg-orange-600 text-white font-medium"
            >
              {loading ? "Creating..." : "Create Knowledge"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
