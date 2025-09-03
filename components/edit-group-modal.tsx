"use client"

import type React from "react"

import { useState } from "react"
import { Search, Settings, Users, X, Trash2 } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"

interface EditGroupModalProps {
  isOpen: boolean
  onClose: () => void
  groupId: string | null
  onSave: (data: any) => Promise<void>
  onDelete: (groupId: string) => Promise<void>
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

export function EditGroupModal({ isOpen, onClose, groupId, onSave, onDelete }: EditGroupModalProps) {
  const [activeTab, setActiveTab] = useState("general")
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  // Mock group data
  const [groupData, setGroupData] = useState({
    name: "DBA",
    description: "DBA Team access",
  })

  // Mock permissions data
  const [permissions, setPermissions] = useState<PermissionCategory[]>([
    {
      title: "Workspace Permissions",
      permissions: [
        { id: "models_access", name: "Models Access", enabled: true },
        { id: "knowledge_access", name: "Knowledge Access", enabled: true },
        { id: "prompts_access", name: "Prompts Access", enabled: true },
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
      permissions: [{ id: "allow_file_upload", name: "Allow File Upload", enabled: true }],
    },
  ])

  // Mock users data
  const [availableUsers] = useState([
    {
      id: "1",
      name: "Stervinrichard",
      email: "stervinrichard.j@infinitisoftware.net",
      avatar: null,
      isMember: true,
    },
    {
      id: "2",
      name: "GenAI User",
      email: "genaiuser@infinitisoftware.net",
      avatar: "GU",
      isMember: false,
    },
    {
      id: "3",
      name: "Admin User",
      email: "admin@localhost",
      avatar: null,
      isMember: false,
    },
  ])

  const [selectedUsers, setSelectedUsers] = useState<string[]>(
    availableUsers.filter((user) => user.isMember).map((user) => user.id),
  )

  const handleInputChange = (name: string, value: string) => {
    setGroupData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePermissionToggle = (categoryIndex: number, permissionIndex: number) => {
    setPermissions((prev) => {
      const newPermissions = [...prev]
      newPermissions[categoryIndex].permissions[permissionIndex].enabled =
        !newPermissions[categoryIndex].permissions[permissionIndex].enabled
      return newPermissions
    })
  }

  const handleUserToggle = (userId: string) => {
    setSelectedUsers((prev) => {
      if (prev.includes(userId)) {
        return prev.filter((id) => id !== userId)
      } else {
        return [...prev, userId]
      }
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await onSave({
        ...groupData,
        permissions,
        users: selectedUsers,
      })
      onClose()
    } catch (error) {
      console.error("Failed to save group:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (groupId && window.confirm("Are you sure you want to delete this group?")) {
      setLoading(true)
      try {
        await onDelete(groupId)
        onClose()
      } catch (error) {
        console.error("Failed to delete group:", error)
      } finally {
        setLoading(false)
      }
    }
  }

  const filteredUsers = availableUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold text-gray-900">Edit User Group</DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose} className="h-6 w-6 p-0">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="general" className="flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>General</span>
            </TabsTrigger>
            <TabsTrigger value="permissions" className="flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Permissions</span>
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>Users ({selectedUsers.length})</span>
            </TabsTrigger>
          </TabsList>

          {/* General Tab */}
          <TabsContent value="general" className="space-y-6 mt-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Name</Label>
                <Input
                  value={groupData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="border-gray-200 focus:border-indigo-500 focus:ring-indigo-500"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Description</Label>
                <Textarea
                  value={groupData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  className="border-gray-200 focus:border-indigo-500 focus:ring-indigo-500"
                  rows={3}
                />
              </div>
            </form>
          </TabsContent>

          {/* Permissions Tab */}
          <TabsContent value="permissions" className="space-y-6 mt-6">
            <div className="space-y-6">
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
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6 mt-6">
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-3 max-h-64 overflow-y-auto">
                {filteredUsers.map((user) => (
                  <div key={user.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg">
                    <Checkbox
                      checked={selectedUsers.includes(user.id)}
                      onCheckedChange={() => handleUserToggle(user.id)}
                      className="data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600"
                    />
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar || undefined} />
                      <AvatarFallback className="bg-gray-100 text-gray-600 text-sm">
                        {user.avatar || user.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-gray-900">{user.name}</span>
                        {user.isMember && (
                          <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 text-xs">MEMBER</Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-500">{user.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Actions */}
        <div className="flex justify-between pt-6 border-t border-gray-200">
          <Button
            variant="outline"
            onClick={handleDelete}
            className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-gray-900 hover:bg-gray-800 text-white font-medium"
          >
            {loading ? "Saving..." : "Save"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
