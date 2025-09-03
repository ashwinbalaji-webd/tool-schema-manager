"use client"

import { Database, FileText, Plus, Upload, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface SchemasPageProps {
  onNavigateToTools: () => void
}

export function SchemasPage({ onNavigateToTools }: SchemasPageProps) {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Schema Management</h1>
          <p className="text-gray-600 mt-1">Manage and validate JSON schemas for your tools</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Create Schema
        </Button>
      </div>

      {/* Empty State */}
      <Card className="shadow-sm border-gray-200">
        <CardContent className="flex items-center justify-center py-16">
          <div className="text-center max-w-md">
            <div className="flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mx-auto mb-6">
              <Database className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Schemas Found</h3>
            <p className="text-gray-600 mb-6">
              Get started by creating your first schema or importing existing ones. Schemas define the structure and
              validation rules for your tool inputs.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Create Schema
              </Button>
              <Button variant="outline" className="border-gray-200 hover:bg-gray-50 bg-transparent">
                <Upload className="w-4 h-4 mr-2" />
                Import Schemas
              </Button>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-3">Or start with existing tools</p>
              <Button variant="link" onClick={onNavigateToTools} className="text-indigo-600 hover:text-indigo-700">
                View Tools
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Schema Categories */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="shadow-sm border-gray-200 opacity-60">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium text-gray-900 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-indigo-600" />
              Input Schemas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-400 mb-1">0</div>
            <p className="text-sm text-gray-500">Tool input validation schemas</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-gray-200 opacity-60">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium text-gray-900 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-emerald-600" />
              Output Schemas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-400 mb-1">0</div>
            <p className="text-sm text-gray-500">Tool output format schemas</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-gray-200 opacity-60">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium text-gray-900 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-orange-600" />
              Custom Schemas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-400 mb-1">0</div>
            <p className="text-sm text-gray-500">User-defined custom schemas</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
