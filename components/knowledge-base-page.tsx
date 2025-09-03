"use client"

import { useState } from "react"
import {
  Search,
  Plus,
  MoreHorizontal,
  Lock,
  Globe,
  FileText,
  Upload,
  FolderOpen,
  RefreshCw,
  Type,
  Cloud,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface KnowledgeBasePageProps {
  onCreateKnowledgeBase: () => void
  onManageAccess: (kbId: string) => void
  onUploadFiles: (kbId: string) => void
}

export function KnowledgeBasePage({ onCreateKnowledgeBase, onManageAccess, onUploadFiles }: KnowledgeBasePageProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const knowledgeBases = [
    {
      id: "1",
      name: "AYP Email Support Knowledge Base",
      description:
        "To build an AI-powered support system that understands, retrieves, and responds to historical email-based support queries. The aim is to automate repetitive support email handling, resolve frequent queries using past conversations.",
      visibility: "private",
      files: 3,
      cloudFiles: 5,
      size: "11.4 MB",
      lastUpdated: "3 months ago",
      createdBy: "User",
      collections: ["Mar_email_threads_groupin...", "FEB_email_threads_groupin...", "Jan_email_threads_groupin..."],
    },
    {
      id: "2",
      name: "Redmine Knowledge Base",
      description:
        "The Redmine Knowledge base is built using structured CSV data to provide comprehensive project management insights and historical ticket resolution patterns.",
      visibility: "private",
      files: 5,
      cloudFiles: 8,
      size: "8.2 MB",
      lastUpdated: "8 hours ago",
      createdBy: "User",
      collections: ["Project_tickets_2024", "User_activity_logs", "Issue_resolution_patterns"],
    },
    {
      id: "3",
      name: "AYP Knowledge Base",
      description:
        "The AYP Knowledge Base is a centralized repository designed to store, organize, and retrieve critical business information, documentation, and institutional knowledge.",
      visibility: "private",
      files: 12,
      cloudFiles: 15,
      size: "24.7 MB",
      lastUpdated: "3 months ago",
      createdBy: "User",
      collections: ["Business_processes", "Technical_documentation", "Training_materials"],
    },
  ]

  const filteredKnowledgeBases = knowledgeBases.filter(
    (kb) =>
      kb.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      kb.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Knowledge Base</h1>
          <p className="text-gray-600 mt-1">Manage your AI knowledge repositories and collections</p>
        </div>
        <Button onClick={onCreateKnowledgeBase} className="bg-orange-500 hover:bg-orange-600 text-white font-medium">
          <Plus className="w-4 h-4 mr-2" />
          Create Knowledge Base
        </Button>
      </div>

      {/* Search and Stats */}
      <div className="flex items-center justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search Knowledge"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>
        <Badge variant="secondary" className="bg-gray-100 text-gray-700 font-medium ml-4">
          {filteredKnowledgeBases.length} knowledge bases
        </Badge>
      </div>

      {/* Knowledge Base Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredKnowledgeBases.map((kb) => (
          <Card key={kb.id} className="shadow-sm border-gray-200 hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 border-emerald-200 text-xs">
                      COLLECTION
                    </Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onManageAccess(kb.id)}>
                          <Lock className="w-4 h-4 mr-2" />
                          Manage Access
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onUploadFiles(kb.id)}>
                          <Upload className="w-4 h-4 mr-2" />
                          Upload Files
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <FolderOpen className="w-4 h-4 mr-2" />
                          Upload Directory
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Sync Directory
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Type className="w-4 h-4 mr-2" />
                          Add Text Content
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Cloud className="w-4 h-4 mr-2" />
                          Connect Cloud Storage
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <CardTitle className="text-lg font-semibold text-gray-900 mb-2">{kb.name}</CardTitle>
                </div>
              </div>
              <CardDescription className="text-sm text-gray-600 line-clamp-3">{kb.description}</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {/* Collections Preview */}
                <div className="space-y-1">
                  {kb.collections.slice(0, 3).map((collection, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <span className="text-gray-700 truncate">{collection}</span>
                      <span className="text-gray-500 text-xs ml-2">
                        {index === 0 ? "4.6 MB" : index === 1 ? "5.3 MB" : "1.5 MB"}
                      </span>
                    </div>
                  ))}
                </div>

                {/* File Statistics */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <FileText className="w-3 h-3" />
                      <span>{kb.files} local</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Cloud className="w-3 h-3" />
                      <span>{kb.cloudFiles} cloud</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span>{kb.size}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {kb.visibility === "private" ? <Lock className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
                    </div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">
                  By {kb.createdBy} • Updated {kb.lastUpdated}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredKnowledgeBases.length === 0 && (
        <Card className="shadow-sm border-gray-200">
          <CardContent className="flex items-center justify-center py-16">
            <div className="text-center max-w-md">
              <div className="flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mx-auto mb-6">
                <FileText className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Knowledge Bases Found</h3>
              <p className="text-gray-600 mb-6">
                {searchQuery
                  ? "No knowledge bases match your search criteria."
                  : "Create your first knowledge base to get started with AI-powered information management."}
              </p>
              <Button onClick={onCreateKnowledgeBase} className="bg-orange-500 hover:bg-orange-600 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Create Knowledge Base
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
