"use client"

import { useState } from "react"
import { Search, Filter, Hash, Lightbulb, Target, CheckCircle, Plus, Settings, Trash2, Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

interface IntentManagementPageProps {
  onAddIntent: () => void
  onEditIntent: (intentId: string) => void
}

export function IntentManagementPage({ onAddIntent, onEditIntent }: IntentManagementPageProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [itemsPerPage, setItemsPerPage] = useState(10)

  // Mock data for intents
  const mockIntents = [
    {
      id: "1",
      name: "Booking Management",
      examples: 0,
      created: "N/A",
    },
    {
      id: "2",
      name: "Travel Information",
      examples: 0,
      created: "N/A",
    },
    {
      id: "3",
      name: "Customer Service",
      examples: 0,
      created: "N/A",
    },
    {
      id: "4",
      name: "Payment Processing",
      examples: 0,
      created: "N/A",
    },
  ]

  const stats = [
    {
      label: "Total Intents",
      value: "4",
      icon: Hash,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
    },
    {
      label: "Total Examples",
      value: "0",
      icon: Lightbulb,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
    {
      label: "With Entities",
      value: "0",
      icon: Target,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      label: "Ready for Training",
      value: "0",
      icon: CheckCircle,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Intent Management</h1>
          <p className="text-gray-600 mt-1">Manage intents for automatic tool classification</p>
        </div>
        <Button onClick={onAddIntent} className="bg-orange-500 hover:bg-orange-600 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Add Intent
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-sm border-gray-200">
            <CardContent className="flex items-center space-x-4 p-6">
              <div className={`flex items-center justify-center w-12 h-12 rounded-xl ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm font-medium text-gray-600">{stat.label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Intent Directory */}
      <Card className="shadow-sm border-gray-200">
        <CardHeader className="border-b border-gray-100 bg-white">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2 text-xl font-bold text-gray-900">
                <Search className="w-5 h-5 text-indigo-600" />
                <span>Intent Directory</span>
              </CardTitle>
              <p className="text-gray-600 mt-1">Manage and organize your intent classification system</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-600">Show:</span>
                <Select value={itemsPerPage.toString()} onValueChange={(value) => setItemsPerPage(Number(value))}>
                  <SelectTrigger className="w-20 border-gray-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Badge variant="secondary" className="bg-gray-100 text-gray-700 font-medium">
                4 total intents
              </Badge>
            </div>
          </div>
        </CardHeader>

        {/* Search and Filter Bar */}
        <div className="px-6 py-4 bg-white border-b border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search intents..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>
            </div>
            <div>
              <Button variant="outline" className="w-full border-gray-200 hover:bg-gray-50 bg-transparent">
                <Filter className="w-4 h-4 mr-2" />
                Advanced Filters
              </Button>
            </div>
          </div>
        </div>

        <CardContent className="p-0">
          {/* Intent Results Header */}
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Intent Results</h3>
            <p className="text-sm text-gray-600 mt-1">4 intents found matching your criteria</p>
          </div>

          {/* Intent List */}
          <div className="divide-y divide-gray-100">
            {mockIntents.map((intent) => (
              <div key={intent.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-gray-900">{intent.name}</h3>
                      <Badge variant="outline" className="text-xs border-gray-200 text-gray-600">
                        ID: {intent.id}
                      </Badge>
                      <Badge className="text-xs bg-yellow-100 text-yellow-700 border-yellow-200">
                        {intent.examples} examples
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <Calendar className="w-3 h-3" />
                      <span>Created: {intent.created}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEditIntent(intent.id)}
                      className="hover:bg-gray-100"
                    >
                      <Settings className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="hover:bg-gray-100 text-red-600">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center px-6 py-4 bg-white border-t border-gray-100">
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" disabled className="border-gray-200 bg-transparent">
                <span className="sr-only">First page</span>
                ««
              </Button>
              <Button variant="outline" size="sm" disabled className="border-gray-200 bg-transparent">
                <span className="sr-only">Previous page</span>‹
              </Button>
              <Button variant="default" size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white">
                1
              </Button>
              <Button variant="outline" size="sm" disabled className="border-gray-200 bg-transparent">
                <span className="sr-only">Next page</span>›
              </Button>
              <Button variant="outline" size="sm" disabled className="border-gray-200 bg-transparent">
                <span className="sr-only">Last page</span>
                »»
              </Button>
            </div>
            <div className="ml-4 text-sm text-gray-600">Showing 1 to 4 of 4 intents</div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
