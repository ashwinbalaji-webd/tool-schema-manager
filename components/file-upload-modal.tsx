"use client"

import type React from "react"

import { useState } from "react"
import { Upload, File, Folder, Cloud, HardDrive, Link, X, Plus, Search, MoreHorizontal } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface FileUploadModalProps {
  isOpen: boolean
  onClose: () => void
  knowledgeBaseId: string
  onUpload: (files: any[]) => Promise<void>
}

interface CloudFile {
  id: string
  name: string
  type: "file" | "folder"
  size?: string
  modifiedTime: string
  mimeType?: string
  selected?: boolean
}

export function FileUploadModal({ isOpen, onClose, knowledgeBaseId, onUpload }: FileUploadModalProps) {
  const [activeTab, setActiveTab] = useState("local")
  const [loading, setLoading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [dragActive, setDragActive] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [cloudConnected, setCloudConnected] = useState(false)
  const [currentPath, setCurrentPath] = useState("My Drive")
  const [searchQuery, setSearchQuery] = useState("")

  // Mock Google Drive files
  const [cloudFiles, setCloudFiles] = useState<CloudFile[]>([
    {
      id: "1",
      name: "Project Documents",
      type: "folder",
      modifiedTime: "Dec 15, 2024",
    },
    {
      id: "2",
      name: "Meeting Notes.docx",
      type: "file",
      size: "2.4 MB",
      modifiedTime: "Dec 14, 2024",
      mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      selected: false,
    },
    {
      id: "3",
      name: "Data Analysis.xlsx",
      type: "file",
      size: "5.1 MB",
      modifiedTime: "Dec 13, 2024",
      mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      selected: false,
    },
    {
      id: "4",
      name: "Presentation.pptx",
      type: "file",
      size: "8.7 MB",
      modifiedTime: "Dec 12, 2024",
      mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      selected: false,
    },
    {
      id: "5",
      name: "Research Papers",
      type: "folder",
      modifiedTime: "Dec 10, 2024",
    },
    {
      id: "6",
      name: "Technical Specs.pdf",
      type: "file",
      size: "3.2 MB",
      modifiedTime: "Dec 9, 2024",
      mimeType: "application/pdf",
      selected: false,
    },
  ])

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files)
      setSelectedFiles((prev) => [...prev, ...files])
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      setSelectedFiles((prev) => [...prev, ...files])
    }
  }

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleCloudFileToggle = (fileId: string) => {
    setCloudFiles((prev) => prev.map((file) => (file.id === fileId ? { ...file, selected: !file.selected } : file)))
  }

  const connectToGoogleDrive = async () => {
    setLoading(true)
    // Simulate Google Drive connection
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setCloudConnected(true)
    setLoading(false)
  }

  const handleUpload = async () => {
    setLoading(true)
    setUploadProgress(0)

    try {
      if (activeTab === "local") {
        // Simulate file upload progress
        for (let i = 0; i <= 100; i += 10) {
          setUploadProgress(i)
          await new Promise((resolve) => setTimeout(resolve, 200))
        }
        await onUpload(selectedFiles)
      } else {
        // Handle cloud file mapping
        const selectedCloudFiles = cloudFiles.filter((file) => file.selected)
        await onUpload(selectedCloudFiles)
      }

      onClose()
      setSelectedFiles([])
      setUploadProgress(0)
    } catch (error) {
      console.error("Upload failed:", error)
    } finally {
      setLoading(false)
    }
  }

  const getFileIcon = (mimeType?: string) => {
    if (!mimeType) return <File className="w-4 h-4" />

    if (mimeType.includes("pdf")) return <File className="w-4 h-4 text-red-500" />
    if (mimeType.includes("word")) return <File className="w-4 h-4 text-blue-500" />
    if (mimeType.includes("sheet")) return <File className="w-4 h-4 text-green-500" />
    if (mimeType.includes("presentation")) return <File className="w-4 h-4 text-orange-500" />

    return <File className="w-4 h-4" />
  }

  const filteredCloudFiles = cloudFiles.filter((file) => file.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const selectedCloudFilesCount = cloudFiles.filter((file) => file.selected).length

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-gray-900">Upload Files</DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="local" className="flex items-center space-x-2">
              <HardDrive className="w-4 h-4" />
              <span>Local Files</span>
            </TabsTrigger>
            <TabsTrigger value="cloud" className="flex items-center space-x-2">
              <Cloud className="w-4 h-4" />
              <span>Cloud Storage</span>
            </TabsTrigger>
          </TabsList>

          {/* Local Files Tab */}
          <TabsContent value="local" className="space-y-6 mt-6">
            {/* Drag & Drop Area */}
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragActive ? "border-indigo-500 bg-indigo-50" : "border-gray-300 hover:border-gray-400"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Drop files here or click to browse</h3>
              <p className="text-gray-600 mb-4">Support for PDF, DOC, DOCX, TXT, CSV, and more</p>
              <input
                type="file"
                multiple
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
                accept=".pdf,.doc,.docx,.txt,.csv,.xlsx,.pptx"
              />
              <Button asChild variant="outline" className="border-gray-200 hover:bg-gray-50 bg-transparent">
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Plus className="w-4 h-4 mr-2" />
                  Choose Files
                </label>
              </Button>
            </div>

            {/* Selected Files List */}
            {selectedFiles.length > 0 && (
              <Card className="shadow-sm border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900">
                    Selected Files ({selectedFiles.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {selectedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <File className="w-5 h-5 text-gray-500" />
                          <div>
                            <p className="font-medium text-gray-900">{file.name}</p>
                            <p className="text-sm text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(index)}
                          className="h-8 w-8 p-0 hover:bg-gray-200"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Upload Progress */}
            {loading && uploadProgress > 0 && (
              <Card className="shadow-sm border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Uploading files...</span>
                    <span className="text-sm text-gray-500">{uploadProgress}%</span>
                  </div>
                  <Progress value={uploadProgress} className="w-full" />
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Cloud Storage Tab */}
          <TabsContent value="cloud" className="space-y-6 mt-6">
            {!cloudConnected ? (
              <Card className="shadow-sm border-gray-200">
                <CardContent className="flex items-center justify-center py-16">
                  <div className="text-center max-w-md">
                    <div className="flex items-center justify-center w-16 h-16 bg-blue-50 rounded-full mx-auto mb-6">
                      <Cloud className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Connect to Google Drive</h3>
                    <p className="text-gray-600 mb-6">
                      Access and map files directly from your Google Drive to this knowledge base.
                    </p>
                    <Button
                      onClick={connectToGoogleDrive}
                      disabled={loading}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                          Connecting...
                        </>
                      ) : (
                        <>
                          <Link className="w-4 h-4 mr-2" />
                          Connect Google Drive
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <>
                {/* Cloud Navigation */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Cloud className="w-4 h-4" />
                    <span>Google Drive</span>
                    <span>/</span>
                    <span className="font-medium text-gray-900">{currentPath}</span>
                  </div>
                  <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 border-emerald-200">
                    Connected
                  </Badge>
                </div>

                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search files and folders..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500"
                  />
                </div>

                {/* Files List */}
                <Card className="shadow-sm border-gray-200">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg font-semibold text-gray-900">Files & Folders</CardTitle>
                      {selectedCloudFilesCount > 0 && (
                        <Badge variant="secondary" className="bg-indigo-100 text-indigo-700 border-indigo-200">
                          {selectedCloudFilesCount} selected
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
                      {filteredCloudFiles.map((file) => (
                        <div key={file.id} className="flex items-center space-x-3 p-4 hover:bg-gray-50">
                          {file.type === "file" && (
                            <Checkbox
                              checked={file.selected || false}
                              onCheckedChange={() => handleCloudFileToggle(file.id)}
                              className="data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600"
                            />
                          )}
                          <div className="flex items-center space-x-3 flex-1">
                            {file.type === "folder" ? (
                              <Folder className="w-5 h-5 text-blue-500" />
                            ) : (
                              getFileIcon(file.mimeType)
                            )}
                            <div className="flex-1">
                              <p className="font-medium text-gray-900">{file.name}</p>
                              <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <span>Modified {file.modifiedTime}</span>
                                {file.size && <span>{file.size}</span>}
                              </div>
                            </div>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Link className="w-4 h-4 mr-2" />
                                Open in Drive
                              </DropdownMenuItem>
                              {file.type === "file" && (
                                <DropdownMenuItem onClick={() => handleCloudFileToggle(file.id)}>
                                  <Plus className="w-4 h-4 mr-2" />
                                  {file.selected ? "Remove from Selection" : "Add to Selection"}
                                </DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>
        </Tabs>

        {/* Actions */}
        <div className="flex justify-between pt-6 border-t border-gray-200">
          <Button variant="outline" onClick={onClose} className="border-gray-200 hover:bg-gray-50 bg-transparent">
            Cancel
          </Button>
          <Button
            onClick={handleUpload}
            disabled={
              loading ||
              (activeTab === "local" && selectedFiles.length === 0) ||
              (activeTab === "cloud" && selectedCloudFilesCount === 0)
            }
            className="bg-orange-500 hover:bg-orange-600 text-white font-medium"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                {activeTab === "local" ? "Uploading..." : "Mapping..."}
              </>
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" />
                {activeTab === "local"
                  ? `Upload ${selectedFiles.length} Files`
                  : `Map ${selectedCloudFilesCount} Files`}
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
