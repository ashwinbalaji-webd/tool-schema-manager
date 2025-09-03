"use client"

import type React from "react"

import { useState } from "react"
import { Settings, X } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"

interface DefaultPermissionsModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (permissions: any) => Promise<void>
}

interface Permission {
  id: string
  name: string
  enabled: boolean
}

interface PermissionCategory {
  title: string
  permissions: Permission[]
}

export function DefaultPermissionsModal({ isOpen, onClose, onSave }: DefaultPermissionsModalProps) {
  const [loading, setLoading] = useState(false)

  // Mock default permissions data
  const [permissions, setPermissions] = useState<PermissionCategory[]>([
    {
      title: "Workspace Permissions",
      permissions: [
        { id: "models_access", name: "Models Access", enabled: false },
        { id: "knowledge_access", name: "Knowledge Access", enabled: false },
        { id: "prompts_access", name: "Prompts Access", enabled: false },
        { id: "tools_access", name: "Tools Access", enabled: false },
      ],
    },
    {
      title: "Sharing Permissions",
      permissions: [
        { id: "models_public_sharing", name: "Models Public Sharing", enabled: false },
        { id: "knowledge_public_sharing", name: "Knowledge Public Sharing", enabled: false },
        { id: "prompts_public_sharing", name: "Prompts Public Sharing", enabled: false },
        { id: "tools_public_sharing", name: "Tools Public Sharing", enabled: false },
      ],
    },
    {
      title: "Chat Permissions",
      permissions: [
        { id: "allow_file_upload", name: "Allow File Upload", enabled: true },
        { id: "allow_chat_controls", name: "Allow Chat Controls", enabled: true },
      ],
    },
  ])

  const handlePermissionToggle = (categoryIndex: number, permissionIndex: number) => {
    setPermissions((prev) => {
      const newPermissions = [...prev]
      newPermissions[categoryIndex].permissions[permissionIndex].enabled =
        !newPermissions[categoryIndex].permissions[permissionIndex].enabled
      return newPermissions
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await onSave(permissions)
      onClose()
    } catch (error) {
      console.error("Failed to save default permissions:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold text-gray-900">Edit Default Permissions</DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose} className="h-6 w-6 p-0">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="flex items-center space-x-2 mb-6">
          <Settings className="w-5 h-5 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Permissions</span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {permissions.map((category, categoryIndex) => (
            <div key={category.title} className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">{category.title}</h3>
              <div className="space-y-3">
                {category.permissions.map((permission, permissionIndex) => (
                  <div key={permission.id} className="flex items-center justify-between py-2">
                    <Label className="text-sm font-medium text-gray-700">{permission.name}</Label>
                    <Switch
                      checked={permission.enabled}
                      onCheckedChange={() => handlePermissionToggle(categoryIndex, permissionIndex)}
                      className="data-[state=checked]:bg-emerald-600"
                    />
                  </div>
                ))}
              </div>
              {categoryIndex < permissions.length - 1 && <Separator className="bg-gray-200" />}
            </div>
          ))}

          <div className="flex justify-end pt-6 border-t border-gray-200">
            <Button type="submit" disabled={loading} className="bg-gray-900 hover:bg-gray-800 text-white font-medium">
              {loading ? "Saving..." : "Save"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
