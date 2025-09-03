"use client"

import { BarChart3, TrendingUp, PieChart, LineChart, Plus } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface AnalyticsPageProps {
  onNavigateToTools: () => void
}

export function AnalyticsPage({ onNavigateToTools }: AnalyticsPageProps) {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics & Insights</h1>
          <p className="text-gray-600 mt-1">Performance metrics and usage analytics for your tools</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Create Report
        </Button>
      </div>

      {/* Empty State */}
      <Card className="shadow-sm border-gray-200">
        <CardContent className="flex items-center justify-center py-16">
          <div className="text-center max-w-md">
            <div className="flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mx-auto mb-6">
              <BarChart3 className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Analytics Data</h3>
            <p className="text-gray-600 mb-6">
              Analytics will be available once you have tools with usage data. Start by creating tools and running
              classifications to see performance insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={onNavigateToTools} className="bg-orange-500 hover:bg-orange-600 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Add Tools
              </Button>
              <Button variant="outline" className="border-gray-200 hover:bg-gray-50 bg-transparent">
                <TrendingUp className="w-4 h-4 mr-2" />
                View Demo Data
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Analytics Categories */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm border-gray-200 opacity-60">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium text-gray-900 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-indigo-600" />
              Usage Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500">Tool usage patterns and frequency</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-gray-200 opacity-60">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium text-gray-900 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-emerald-600" />
              Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500">Response times and success rates</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-gray-200 opacity-60">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium text-gray-900 flex items-center">
              <PieChart className="w-5 h-5 mr-2 text-purple-600" />
              Intent Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500">Classification accuracy and distribution</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-gray-200 opacity-60">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium text-gray-900 flex items-center">
              <LineChart className="w-5 h-5 mr-2 text-orange-600" />
              Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500">Historical trends and forecasts</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
