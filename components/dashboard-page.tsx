"use client"

import { BarChart3, TrendingUp, Users, Activity, Plus, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface DashboardPageProps {
  onNavigateToTools: () => void
}

export function DashboardPage({ onNavigateToTools }: DashboardPageProps) {
  const quickStats = [
    { label: "Total Tools", value: "25", change: "+12%", icon: BarChart3 },
    { label: "Active Intents", value: "13", change: "+8%", icon: TrendingUp },
    { label: "Classifications", value: "1,247", change: "+23%", icon: Activity },
    { label: "Success Rate", value: "94.2%", change: "+2.1%", icon: Users },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">System overview and key performance metrics</p>
      </div>

      {/* Quick Stats */}
      <div className="grid auto-rows-min gap-4 md:grid-cols-4">
        {quickStats.map((stat, index) => (
          <Card key={index} className="shadow-sm border-gray-200">
            <CardContent className="flex items-center space-x-4 p-6">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600">
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm font-medium text-gray-600">{stat.label}</div>
                <div className="text-xs text-emerald-600 font-medium">{stat.change}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Dashboard Content */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Activity */}
        <Card className="shadow-sm border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Recent Activity</CardTitle>
            <CardDescription>Latest tool classifications and system events</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <Activity className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Recent Activity</h3>
                  <p className="text-gray-600 mb-4">Activity will appear here once you start using tools</p>
                  <Button onClick={onNavigateToTools} className="bg-orange-500 hover:bg-orange-600 text-white">
                    View Tools
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="shadow-sm border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start bg-transparent" onClick={onNavigateToTools}>
                <Plus className="w-4 h-4 mr-2" />
                Add New Tool
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                <BarChart3 className="w-4 h-4 mr-2" />
                View Analytics
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                <TrendingUp className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
