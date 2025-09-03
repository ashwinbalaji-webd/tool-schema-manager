"use client"

import { useState } from "react"
import { Search, Plus, MoreHorizontal, Edit, Trash2, Copy, Shield, Users, Settings } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface UserManagementPageProps {
  onAddUser: () => void
  onAddGroup: () => void
  onEditUser: (userId: string) => void
  onEditGroup: (groupId: string) => void
  onEditDefaultPermissions: () => void
}

export function UserManagementPage({
  onAddUser,
  onAddGroup,
  onEditUser,
  onEditGroup,
  onEditDefaultPermissions,
}: UserManagementPageProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("users")

  const users = [
    {
      id: "1",
      name: "User",
      email: "admin@localhost",
      role: "ADMIN",
      lastActive: "a month ago",
      createdAt: "April 23, 2025",
      oauthId: null,
      avatar: null,
    },
    {
      id: "2",
      name: "GenAI Admin",
      email: "genai@infinitisoftware.net",
      role: "ADMIN",
      lastActive: "a few seconds ago",
      createdAt: "April 23, 2025",
      oauthId: null,
      avatar: null,
    },
    {
      id: "3",
      name: "GenAI User",
      email: "genaiuser@infinitisoftware.net",
      role: "USER",
      lastActive: "4 months ago",
      createdAt: "April 23, 2025",
      oauthId: "oauth123",
      avatar: "GU",
    },
    {
      id: "4",
      name: "Stervinrichard",
      email: "stervinrichard.j@infinitisoftware.net",
      role: "USER",
      lastActive: "4 months ago",
      createdAt: "April 29, 2025",
      oauthId: "oauth456",
      avatar: null,
    },
  ]

  const groups = [
    {
      id: "1",
      name: "DBA",
      description: "DBA Team access",
      userCount: 1,
      permissions: ["database_access", "admin_tools"],
    },
    {
      id: "2",
      name: "User",
      description: "Standard user access",
      userCount: 1,
      permissions: ["basic_access"],
    },
  ]

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.role.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredGroups = groups.filter(
    (group) =>
      group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600 mt-1">Manage users, groups, and access permissions</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button onClick={onAddGroup} variant="outline" className="border-gray-200 hover:bg-gray-50 bg-transparent">
            <Users className="w-4 h-4 mr-2" />
            Add Group
          </Button>
          <Button onClick={onAddUser} className="bg-orange-500 hover:bg-orange-600 text-white font-medium">
            <Plus className="w-4 h-4 mr-2" />
            Add User
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search users and groups..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="users" className="flex items-center space-x-2">
            <Shield className="w-4 h-4" />
            <span>Users ({filteredUsers.length})</span>
          </TabsTrigger>
          <TabsTrigger value="groups" className="flex items-center space-x-2">
            <Users className="w-4 h-4" />
            <span>Groups ({filteredGroups.length})</span>
          </TabsTrigger>
        </TabsList>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-4">
          <Card className="shadow-sm border-gray-200">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Role
                      </th>
                      <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Last Active
                      </th>
                      <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Created At
                      </th>
                      <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                        OAuth ID
                      </th>
                      <th className="text-right py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="py-4 px-6">
                          <Badge
                            variant={user.role === "ADMIN" ? "default" : "secondary"}
                            className={
                              user.role === "ADMIN"
                                ? "bg-purple-100 text-purple-700 border-purple-200"
                                : "bg-emerald-100 text-emerald-700 border-emerald-200"
                            }
                          >
                            {user.role}
                          </Badge>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={user.avatar || undefined} />
                              <AvatarFallback className="bg-gray-100 text-gray-600 text-sm">
                                {user.avatar || user.name.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <span className="font-medium text-gray-900">{user.name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-gray-600">{user.email}</td>
                        <td className="py-4 px-6 text-gray-500 text-sm">{user.lastActive}</td>
                        <td className="py-4 px-6 text-gray-500 text-sm">{user.createdAt}</td>
                        <td className="py-4 px-6">
                          {user.oauthId ? (
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                <Copy className="w-3 h-3" />
                              </Button>
                              <span className="text-xs text-gray-500">OAuth</span>
                            </div>
                          ) : (
                            <span className="text-gray-400 text-sm">-</span>
                          )}
                        </td>
                        <td className="py-4 px-6 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => onEditUser(user.id)}>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit User
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete User
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Groups Tab */}
        <TabsContent value="groups" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredGroups.map((group) => (
              <Card key={group.id} className="shadow-sm border-gray-200 hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold text-gray-900">{group.name}</CardTitle>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onEditGroup(group.id)}>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit Group
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete Group
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <CardDescription>{group.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>
                        {group.userCount} user{group.userCount !== 1 ? "s" : ""}
                      </span>
                    </div>
                    <Badge variant="outline" className="text-xs border-gray-200 text-gray-600">
                      {group.permissions.length} permission{group.permissions.length !== 1 ? "s" : ""}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Default Permissions Card */}
          <Card className="shadow-sm border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-gray-600" />
                  <div>
                    <CardTitle className="text-lg font-semibold text-gray-900">Default permissions</CardTitle>
                    <CardDescription>applies to all users with the "user" role</CardDescription>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onEditDefaultPermissions}
                  className="h-8 w-8 p-0 hover:bg-gray-100"
                >
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
