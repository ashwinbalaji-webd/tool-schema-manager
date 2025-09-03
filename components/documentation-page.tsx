"use client"

import { FileText, Book, ExternalLink, Search, Plus, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface DocumentationPageProps {
  onNavigateToTools: () => void
}

export function DocumentationPage({ onNavigateToTools }: DocumentationPageProps) {
  const docCategories = [
    {
      title: "Getting Started",
      description: "Basic setup and configuration guides",
      icon: Book,
      color: "text-indigo-600",
      articles: 0,
    },
    {
      title: "API Reference",
      description: "Complete API documentation and examples",
      icon: FileText,
      color: "text-emerald-600",
      articles: 0,
    },
    {
      title: "Tool Development",
      description: "Guide to creating and managing tools",
      icon: FileText,
      color: "text-purple-600",
      articles: 0,
    },
    {
      title: "Best Practices",
      description: "Recommended patterns and workflows",
      icon: FileText,
      color: "text-orange-600",
      articles: 0,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Documentation</h1>
          <p className="text-gray-600 mt-1">Guides, tutorials, and API reference</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Add Article
        </Button>
      </div>

      {/* Search Bar */}
      <Card className="shadow-sm border-gray-200">
        <CardContent className="p-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search documentation..."
              className="pl-10 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Empty State */}
      <Card className="shadow-sm border-gray-200">
        <CardContent className="flex items-center justify-center py-16">
          <div className="text-center max-w-md">
            <div className="flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mx-auto mb-6">
              <FileText className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Documentation Coming Soon</h3>
            <p className="text-gray-600 mb-6">
              We're working on comprehensive documentation to help you get the most out of the Tool Schema Manager. In
              the meantime, explore the tools section to get started.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={onNavigateToTools} className="bg-orange-500 hover:bg-orange-600 text-white">
                <ArrowRight className="w-4 h-4 mr-2" />
                Explore Tools
              </Button>
              <Button variant="outline" className="border-gray-200 hover:bg-gray-50 bg-transparent">
                <ExternalLink className="w-4 h-4 mr-2" />
                View API Docs
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Documentation Categories */}
      <div className="grid gap-4 md:grid-cols-2">
        {docCategories.map((category, index) => (
          <Card key={index} className="shadow-sm border-gray-200 opacity-60">
            <CardHeader>
              <CardTitle className="text-lg font-medium text-gray-900 flex items-center">
                <category.icon className={`w-5 h-5 mr-3 ${category.color}`} />
                {category.title}
              </CardTitle>
              <CardDescription>{category.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{category.articles} articles</span>
                <Button variant="ghost" size="sm" className="text-indigo-600 hover:text-indigo-700">
                  View All
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
