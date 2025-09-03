"use client"

import { Settings, User, Bell, Shield, Database, Palette, Globe, Key } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

export function SettingsPage() {
  const settingsCategories = [
    {
      title: "Profile Settings",
      description: "Manage your account information and preferences",
      icon: User,
      color: "text-indigo-600",
    },
    {
      title: "Notifications",
      description: "Configure email and system notifications",
      icon: Bell,
      color: "text-emerald-600",
    },
    {
      title: "Security",
      description: "Password, authentication, and security settings",
      icon: Shield,
      color: "text-red-600",
    },
    {
      title: "Data & Privacy",
      description: "Data retention and privacy preferences",
      icon: Database,
      color: "text-purple-600",
    },
    {
      title: "Appearance",
      description: "Theme, layout, and display preferences",
      icon: Palette,
      color: "text-pink-600",
    },
    {
      title: "API & Integrations",
      description: "API keys and third-party integrations",
      icon: Key,
      color: "text-orange-600",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Manage your account preferences and system configuration</p>
      </div>

      {/* Quick Settings */}
      <Card className="shadow-sm border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">Quick Settings</CardTitle>
          <CardDescription>Commonly used settings and preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Profile Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-gray-900">Profile Information</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input id="fullName" defaultValue="Admin User" className="border-gray-200" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" defaultValue="admin@toolschema.com" className="border-gray-200" />
              </div>
            </div>
          </div>

          <Separator />

          {/* Notification Preferences */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-gray-900">Notification Preferences</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="emailNotifications">Email Notifications</Label>
                  <p className="text-sm text-gray-500">Receive email updates about system events</p>
                </div>
                <Switch id="emailNotifications" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="toolAlerts">Tool Alerts</Label>
                  <p className="text-sm text-gray-500">Get notified when tools fail or need attention</p>
                </div>
                <Switch id="toolAlerts" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="weeklyReports">Weekly Reports</Label>
                  <p className="text-sm text-gray-500">Receive weekly usage and performance reports</p>
                </div>
                <Switch id="weeklyReports" />
              </div>
            </div>
          </div>

          <Separator />

          {/* System Preferences */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-gray-900">System Preferences</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="timezone">Timezone</Label>
                <Select defaultValue="utc">
                  <SelectTrigger className="border-gray-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="utc">UTC (Coordinated Universal Time)</SelectItem>
                    <SelectItem value="est">EST (Eastern Standard Time)</SelectItem>
                    <SelectItem value="pst">PST (Pacific Standard Time)</SelectItem>
                    <SelectItem value="gmt">GMT (Greenwich Mean Time)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="language">Language</Label>
                <Select defaultValue="en">
                  <SelectTrigger className="border-gray-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Spanish</SelectItem>
                    <SelectItem value="fr">French</SelectItem>
                    <SelectItem value="de">German</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">Save Changes</Button>
          </div>
        </CardContent>
      </Card>

      {/* Settings Categories */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {settingsCategories.map((category, index) => (
          <Card key={index} className="shadow-sm border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium text-gray-900 flex items-center">
                <category.icon className={`w-5 h-5 mr-3 ${category.color}`} />
                {category.title}
              </CardTitle>
              <CardDescription className="text-sm">{category.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" size="sm" className="text-indigo-600 hover:text-indigo-700 p-0">
                Configure →
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Advanced Settings */}
      <Card className="shadow-sm border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900 flex items-center">
            <Settings className="w-5 h-5 mr-2 text-gray-600" />
            Advanced Settings
          </CardTitle>
          <CardDescription>System-level configuration and maintenance options</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-gray-900">System Maintenance</h4>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <Database className="w-4 h-4 mr-2" />
                  Clear Cache
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <Globe className="w-4 h-4 mr-2" />
                  Reset API Connections
                </Button>
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-gray-900">Data Management</h4>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <Database className="w-4 h-4 mr-2" />
                  Export Data
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start bg-transparent text-red-600 border-red-200 hover:bg-red-50"
                >
                  <Database className="w-4 h-4 mr-2" />
                  Reset All Data
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
