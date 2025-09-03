"use client"
import { useState, useEffect } from "react"
import {
  User,
  LogOut,
  Wrench,
  Hash,
  CheckCircle,
  Settings,
  Calendar,
  Search,
  Filter,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  Plus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import { AppSidebar } from "./components/app-sidebar"
import { LoginForm } from "./components/login-form"
import { ToolForm } from "./components/tool-form"
import { IntentForm } from "./components/intent-form"
import { ImportModal } from "./components/import-modal"
import { DashboardPage } from "./components/dashboard-page"
import { AnalyticsPage } from "./components/analytics-page"
import { DocumentationPage } from "./components/documentation-page"
import { SettingsPage } from "./components/settings-page"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { KnowledgeBasePage } from "./components/knowledge-base-page"
import { UserManagementPage } from "./components/user-management-page"
import { CreateKnowledgeBaseModal } from "./components/create-knowledge-base-modal"
import { AddUserModal } from "./components/add-user-modal"
import { AddGroupModal } from "./components/add-group-modal"
import { AccessControlModal } from "./components/access-control-modal"
import { EditGroupModal } from "./components/edit-group-modal"
import { DefaultPermissionsModal } from "./components/default-permissions-modal"
import { FileUploadModal } from "./components/file-upload-modal"
import { IntentManagementPage } from "./components/intent-management-page"

export default function Component() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [activeMenu, setActiveMenu] = useState("dashboard")
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(5)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [isToolFormOpen, setIsToolFormOpen] = useState(false)
  const [editingTool, setEditingTool] = useState<string | null>(null)
  const [isIntentFormOpen, setIsIntentFormOpen] = useState(false)
  const [editingIntent, setEditingIntent] = useState<string | null>(null)
  const [isImportModalOpen, setIsImportModalOpen] = useState(false)
  const [isCreateKnowledgeBaseOpen, setIsCreateKnowledgeBaseOpen] = useState(false)
  const [isAddUserOpen, setIsAddUserOpen] = useState(false)
  const [isAddGroupOpen, setIsAddGroupOpen] = useState(false)
  const [isAccessControlOpen, setIsAccessControlOpen] = useState(false)
  const [isEditGroupOpen, setIsEditGroupOpen] = useState(false)
  const [isDefaultPermissionsOpen, setIsDefaultPermissionsOpen] = useState(false)
  const [selectedKnowledgeBaseId, setSelectedKnowledgeBaseId] = useState<string | null>(null)
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null)
  const [isFileUploadOpen, setIsFileUploadOpen] = useState(false)
  const [selectedKnowledgeBaseForUpload, setSelectedKnowledgeBaseForUpload] = useState<string | null>(null)

  // Mock data for intents
  const mockIntents = [
    { id: "1", name: "Booking Management" },
    { id: "2", name: "Travel Information" },
    { id: "3", name: "Customer Service" },
    { id: "4", name: "Payment Processing" },
  ]

  // Mock tools data structure
  const mockTools: Record<string, any> = {
    "25": {
      name: "cancel_booking_request",
      description: "Cancel an existing booking using booking ID and PN...",
      intent_id: "1",
      api_path: "/api/v1/booking/cancel",
      api_method: "POST",
      inputSchema: {
        type: "object",
        properties: {
          booking_id: { type: "string", description: "Booking ID" },
          pnr: { type: "string", description: "PNR number" },
        },
        required: ["booking_id"],
      },
    },
  }

  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, selectedStatus])

  const handleLogin = (credentials: { email: string; password: string }) => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
  }

  const handleMenuChange = (menu: string) => {
    setActiveMenu(menu)
  }

  const handleNavigateToTools = () => {
    setActiveMenu("tools")
  }

  const handleAddNewTool = () => {
    setEditingTool(null)
    setIsToolFormOpen(true)
  }

  const handleEditTool = (toolId: string) => {
    setEditingTool(toolId)
    setIsToolFormOpen(true)
  }

  const handleSaveTool = async (toolData: any) => {
    // Mock save function - in real app, this would call your API
    console.log("Saving tool:", toolData)
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))
  }

  const handleAddNewIntent = () => {
    setIsIntentFormOpen(true)
  }

  const handleEditIntent = (intentId: string) => {
    setEditingIntent(intentId)
    setIsIntentFormOpen(true)
  }

  const handleImportTools = async (toolsData: any, replaceExisting: boolean) => {
    // Mock import function - in real app, this would call your API
    console.log("Importing tools:", toolsData, "Replace existing:", replaceExisting)
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock response
    return {
      imported: Array.isArray(toolsData) ? toolsData.length : Object.keys(toolsData).length,
      skipped: 0,
      total_processed: Array.isArray(toolsData) ? toolsData.length : Object.keys(toolsData).length,
      errors: [],
    }
  }

  const handleCreateKnowledgeBase = () => {
    setIsCreateKnowledgeBaseOpen(true)
  }

  const handleAddUser = () => {
    setIsAddUserOpen(true)
  }

  const handleAddGroup = () => {
    setIsAddGroupOpen(true)
  }

  const handleEditGroup = (groupId: string) => {
    setSelectedGroupId(groupId)
    setIsEditGroupOpen(true)
  }

  const handleEditDefaultPermissions = () => {
    setIsDefaultPermissionsOpen(true)
  }

  const handleManageAccess = (kbId: string) => {
    setSelectedKnowledgeBaseId(kbId)
    setIsAccessControlOpen(true)
  }

  const handleUploadFiles = (kbId: string) => {
    setSelectedKnowledgeBaseForUpload(kbId)
    setIsFileUploadOpen(true)
  }

  const handleFileUpload = async (files: any[]) => {
    console.log("Uploading files to knowledge base:", selectedKnowledgeBaseForUpload, files)
    await new Promise((resolve) => setTimeout(resolve, 2000))
  }

  const handleSaveKnowledgeBase = async (data: any) => {
    console.log("Creating knowledge base:", data)
    await new Promise((resolve) => setTimeout(resolve, 1000))
  }

  const handleSaveUser = async (data: any) => {
    console.log("Adding user:", data)
    await new Promise((resolve) => setTimeout(resolve, 1000))
  }

  const handleSaveGroup = async (data: any) => {
    console.log("Adding/Editing group:", data)
    await new Promise((resolve) => setTimeout(resolve, 1000))
  }

  const handleDeleteGroup = async (groupId: string) => {
    console.log("Deleting group:", groupId)
    await new Promise((resolve) => setTimeout(resolve, 1000))
  }

  const handleSaveAccessControl = async (data: any) => {
    console.log("Updating access control:", data)
    await new Promise((resolve) => setTimeout(resolve, 1000))
  }

  const handleSaveDefaultPermissions = async (permissions: any) => {
    console.log("Updating default permissions:", permissions)
    await new Promise((resolve) => setTimeout(resolve, 1000))
  }

  // If not authenticated, show login form
  if (!isAuthenticated) {
    return <LoginForm onLogin={handleLogin} />
  }

  const getPageTitle = () => {
    switch (activeMenu) {
      case "dashboard":
        return "Dashboard"
      case "tools":
        return "Tools"
      case "intents":
        return "Intent Management"
      case "knowledge-base":
        return "Knowledge Base"
      case "user-management":
        return "User Management"
      case "analytics":
        return "Analytics"
      case "documentation":
        return "Documentation"
      case "settings":
        return "Settings"
      default:
        return "Dashboard"
    }
  }

  const renderPageContent = () => {
    switch (activeMenu) {
      case "dashboard":
        return <DashboardPage onNavigateToTools={handleNavigateToTools} />
      case "intents":
        return <IntentManagementPage onAddIntent={handleAddNewIntent} onEditIntent={handleEditIntent} />
      case "knowledge-base":
        return (
          <KnowledgeBasePage
            onCreateKnowledgeBase={handleCreateKnowledgeBase}
            onManageAccess={handleManageAccess}
            onUploadFiles={handleUploadFiles}
          />
        )
      case "user-management":
        return (
          <UserManagementPage
            onAddUser={handleAddUser}
            onAddGroup={handleAddGroup}
            onEditUser={() => {}}
            onEditGroup={handleEditGroup}
            onEditDefaultPermissions={handleEditDefaultPermissions}
          />
        )
      case "analytics":
        return <AnalyticsPage onNavigateToTools={handleNavigateToTools} />
      case "documentation":
        return <DocumentationPage onNavigateToTools={handleNavigateToTools} />
      case "settings":
        return <SettingsPage />
      case "tools":
      default:
        return renderToolsPage()
    }
  }

  const renderToolsPage = () => {
    const stats = [
      { label: "Total Tools", value: "25", icon: Wrench, color: "bg-indigo-50 text-indigo-600 border-indigo-100" },
      { label: "Total Intents", value: "13", icon: Hash, color: "bg-emerald-50 text-emerald-600 border-emerald-100" },
      {
        label: "Tools with Intent",
        value: "8",
        icon: CheckCircle,
        color: "bg-purple-50 text-purple-600 border-purple-100",
      },
      { label: "With API Path", value: "3", icon: Settings, color: "bg-orange-50 text-orange-600 border-orange-100" },
    ]

    // Extended tools data for pagination demo
    const allTools = [
      {
        id: "25",
        name: "cancel_booking_request",
        description: "Cancel an existing booking using booking ID and PN...",
        created: "05/08/2025",
        status: "active",
      },
      {
        id: "24",
        name: "invoice_request",
        description: "Generate an invoice for a booking and send it via ...",
        created: "05/08/2025",
        status: "active",
      },
      {
        id: "23",
        name: "modify_booking",
        description: "Modify an existing booking.",
        created: "05/08/2025",
        status: "active",
      },
      {
        id: "22",
        name: "get_boarding_pass",
        description: "Retrieve a boarding pass using PNR and traveler in...",
        created: "05/08/2025",
        status: "inactive",
      },
      {
        id: "21",
        name: "cab_booking_request",
        description: "Book a cab with pickup and drop-off details.",
        created: "05/08/2025",
        status: "active",
      },
      {
        id: "20",
        name: "hotel_search_request",
        description: "Search for available hotels in a specific location.",
        created: "04/08/2025",
        status: "active",
      },
      {
        id: "19",
        name: "flight_status_check",
        description: "Check the current status of a flight using flight number.",
        created: "04/08/2025",
        status: "active",
      },
      {
        id: "18",
        name: "weather_forecast",
        description: "Get weather forecast for travel destinations.",
        created: "04/08/2025",
        status: "inactive",
      },
      {
        id: "17",
        name: "currency_converter",
        description: "Convert currencies for international travel.",
        created: "03/08/2025",
        status: "active",
      },
      {
        id: "16",
        name: "travel_insurance",
        description: "Purchase travel insurance for bookings.",
        created: "03/08/2025",
        status: "active",
      },
      {
        id: "15",
        name: "seat_selection",
        description: "Select or change seats for existing bookings.",
        created: "03/08/2025",
        status: "active",
      },
      {
        id: "14",
        name: "meal_preference",
        description: "Set meal preferences for flight bookings.",
        created: "02/08/2025",
        status: "inactive",
      },
      {
        id: "13",
        name: "baggage_allowance",
        description: "Check baggage allowance for different fare types.",
        created: "02/08/2025",
        status: "active",
      },
      {
        id: "12",
        name: "loyalty_points",
        description: "Check and redeem loyalty points for bookings.",
        created: "02/08/2025",
        status: "active",
      },
      {
        id: "11",
        name: "refund_request",
        description: "Process refund requests for cancelled bookings.",
        created: "01/08/2025",
        status: "active",
      },
      {
        id: "10",
        name: "upgrade_request",
        description: "Request seat or service upgrades for existing bookings.",
        created: "01/08/2025",
        status: "inactive",
      },
      {
        id: "9",
        name: "travel_documents",
        description: "Verify travel document requirements for destinations.",
        created: "01/08/2025",
        status: "active",
      },
      {
        id: "8",
        name: "group_booking",
        description: "Handle group bookings for multiple passengers.",
        created: "31/07/2025",
        status: "active",
      },
      {
        id: "7",
        name: "special_assistance",
        description: "Request special assistance for passengers with disabilities.",
        created: "31/07/2025",
        status: "active",
      },
      {
        id: "6",
        name: "pet_travel",
        description: "Arrange pet travel services and documentation.",
        created: "30/07/2025",
        status: "inactive",
      },
      {
        id: "5",
        name: "visa_requirements",
        description: "Check visa requirements for international destinations.",
        created: "30/07/2025",
        status: "active",
      },
      {
        id: "4",
        name: "airport_transfer",
        description: "Book airport transfer services.",
        created: "29/07/2025",
        status: "active",
      },
      {
        id: "3",
        name: "travel_alerts",
        description: "Get travel alerts and advisories for destinations.",
        created: "29/07/2025",
        status: "active",
      },
      {
        id: "2",
        name: "feedback_submission",
        description: "Submit feedback and reviews for completed trips.",
        created: "28/07/2025",
        status: "active",
      },
      {
        id: "1",
        name: "emergency_contact",
        description: "Manage emergency contact information for travelers.",
        created: "28/07/2025",
        status: "active",
      },
    ]

    // Filter and search tools
    const filteredTools = allTools.filter((tool) => {
      const matchesSearch =
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = selectedStatus === "all" || tool.status === selectedStatus
      return matchesSearch && matchesStatus
    })

    // Pagination calculations
    const totalItems = filteredTools.length
    const totalPages = Math.ceil(totalItems / itemsPerPage)
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    const currentTools = filteredTools.slice(startIndex, endIndex)
    const startItem = startIndex + 1
    const endItem = Math.min(endIndex, totalItems)

    const handlePageChange = (page: number) => {
      setCurrentPage(page)
    }

    const handleItemsPerPageChange = (value: string) => {
      setItemsPerPage(Number(value))
      setCurrentPage(1) // Reset to first page when changing items per page
    }

    // Generate page numbers for pagination
    const getPageNumbers = () => {
      const pages = []
      const maxVisiblePages = 5

      if (totalPages <= maxVisiblePages) {
        for (let i = 1; i <= totalPages; i++) {
          pages.push(i)
        }
      } else {
        if (currentPage <= 3) {
          for (let i = 1; i <= 4; i++) {
            pages.push(i)
          }
          pages.push("...")
          pages.push(totalPages)
        } else if (currentPage >= totalPages - 2) {
          pages.push(1)
          pages.push("...")
          for (let i = totalPages - 3; i <= totalPages; i++) {
            pages.push(i)
          }
        } else {
          pages.push(1)
          pages.push("...")
          for (let i = currentPage - 1; i <= currentPage + 1; i++) {
            pages.push(i)
          }
          pages.push("...")
          pages.push(totalPages)
        }
      }

      return pages
    }

    return (
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Tool Management</h1>
            <p className="text-gray-600 mt-1">AI-powered tool schema management and intent classification</p>
          </div>
          <Button onClick={handleAddNewTool} className="bg-orange-500 hover:bg-orange-600 text-white font-medium">
            <Plus className="w-4 h-4 mr-2" />
            Add Company
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid auto-rows-min gap-4 md:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={index} className={`border ${stat.color.split(" ").slice(-1)[0]} shadow-sm`}>
              <CardContent className="flex items-center space-x-4 p-6">
                <div
                  className={`flex items-center justify-center w-12 h-12 rounded-xl ${stat.color.split(" ").slice(0, -1).join(" ")}`}
                >
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm font-medium text-gray-600">{stat.label}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Available Tools */}
        <Card className="shadow-sm border-gray-200">
          <CardHeader className="border-b border-gray-100 bg-white">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2 text-xl font-bold text-gray-900">
                  <Search className="w-5 h-5 text-indigo-600" />
                  <span>Tool Discovery</span>
                </CardTitle>
                <CardDescription className="text-gray-600 mt-1">
                  AI-powered search to discover and evaluate potential tool partnerships
                </CardDescription>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-600">Show:</span>
                  <Select value={itemsPerPage.toString()} onValueChange={handleItemsPerPageChange}>
                    <SelectTrigger className="w-20 border-gray-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5</SelectItem>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="20">20</SelectItem>
                      <SelectItem value="50">50</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Badge variant="secondary" className="bg-gray-100 text-gray-700 font-medium">
                  {totalItems} total tools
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
                    placeholder="Search tools..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500"
                  />
                </div>
              </div>
              <div>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="border-gray-200 focus:border-indigo-500 focus:ring-indigo-500">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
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
            {/* Search Results Header */}
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">Search Results</h3>
              <p className="text-sm text-gray-600 mt-1">{totalItems} tool prospects found matching your criteria</p>
            </div>

            <div className="divide-y divide-gray-100">
              {currentTools.map((tool) => (
                <div
                  key={tool.id}
                  className="flex items-center justify-between p-6 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-gray-900">{tool.name}</h3>
                      <Badge variant="outline" className="text-xs border-gray-200 text-gray-600">
                        ID: {tool.id}
                      </Badge>
                      <Badge
                        variant={tool.status === "active" ? "default" : "secondary"}
                        className={`text-xs ${
                          tool.status === "active"
                            ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                            : "bg-gray-100 text-gray-600 border-gray-200"
                        }`}
                      >
                        {tool.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{tool.description}</p>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <Calendar className="w-3 h-3" />
                      <span>Created: {tool.created}</span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEditTool(tool.id)}
                    className="hover:bg-gray-100"
                  >
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between px-6 py-4 bg-white border-t border-gray-100">
              <div className="text-sm text-gray-600 font-medium">
                Showing {startItem} to {endItem} of {totalItems} tools
              </div>

              <div className="flex items-center space-x-2">
                {/* First Page */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(1)}
                  disabled={currentPage === 1}
                  className="border-gray-200 hover:bg-gray-50"
                >
                  <ChevronsLeft className="w-4 h-4" />
                </Button>

                {/* Previous Page */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="border-gray-200 hover:bg-gray-50"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>

                {/* Page Numbers */}
                <div className="flex items-center space-x-1">
                  {getPageNumbers().map((page, index) => (
                    <div key={index}>
                      {page === "..." ? (
                        <span className="px-3 py-1 text-sm text-gray-500">...</span>
                      ) : (
                        <Button
                          variant={currentPage === page ? "default" : "outline"}
                          size="sm"
                          onClick={() => handlePageChange(page as number)}
                          className={`w-8 h-8 p-0 ${
                            currentPage === page
                              ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                              : "border-gray-200 hover:bg-gray-50"
                          }`}
                        >
                          {page}
                        </Button>
                      )}
                    </div>
                  ))}
                </div>

                {/* Next Page */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="border-gray-200 hover:bg-gray-50"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>

                {/* Last Page */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(totalPages)}
                  disabled={currentPage === totalPages}
                  className="border-gray-200 hover:bg-gray-50"
                >
                  <ChevronsRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <SidebarProvider>
      <AppSidebar
        activeMenu={activeMenu}
        onMenuChange={handleMenuChange}
        onAddNewTool={handleAddNewTool}
        onAddNewIntent={handleAddNewIntent}
        onImportTools={() => setIsImportModalOpen(true)}
      />
      <SidebarInset>
        {/* Header */}
        <header className="sticky top-0 z-50 flex h-16 shrink-0 items-center gap-2 border-b bg-white px-6 shadow-sm">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="#" className="text-gray-600 hover:text-indigo-600">
                  Dashboard
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-gray-900 font-medium">{getPageTitle()}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="ml-auto flex items-center space-x-4">
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <span className="text-sm font-medium text-emerald-700">All Systems Operational</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <User className="w-4 h-4" />
              <span className="font-medium">Admin User</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="border-gray-200 hover:bg-gray-50 bg-transparent"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex flex-1 flex-col gap-6 p-6 bg-gray-50">{renderPageContent()}</div>

        {/* Tool Form Modal */}
        <ToolForm
          isOpen={isToolFormOpen}
          onClose={() => setIsToolFormOpen(false)}
          editingTool={editingTool}
          tools={mockTools}
          intents={mockIntents}
          onSave={handleSaveTool}
        />

        {/* Intent Form Modal */}
        <IntentForm
          isOpen={isIntentFormOpen}
          onClose={() => {
            setIsIntentFormOpen(false)
            setEditingIntent(null)
          }}
          editingIntent={editingIntent}
          intents={mockIntents}
          onSave={handleSaveTool}
        />

        {/* Import Modal */}
        <ImportModal
          isOpen={isImportModalOpen}
          onClose={() => setIsImportModalOpen(false)}
          onImport={handleImportTools}
        />

        {/* Create Knowledge Base Modal */}
        <CreateKnowledgeBaseModal
          isOpen={isCreateKnowledgeBaseOpen}
          onClose={() => setIsCreateKnowledgeBaseOpen(false)}
          onSave={handleSaveKnowledgeBase}
        />

        {/* Add User Modal */}
        <AddUserModal isOpen={isAddUserOpen} onClose={() => setIsAddUserOpen(false)} onSave={handleSaveUser} />

        {/* Add Group Modal */}
        <AddGroupModal isOpen={isAddGroupOpen} onClose={() => setIsAddGroupOpen(false)} onSave={handleSaveGroup} />

        {/* Edit Group Modal */}
        <EditGroupModal
          isOpen={isEditGroupOpen}
          onClose={() => setIsEditGroupOpen(false)}
          groupId={selectedGroupId}
          onSave={handleSaveGroup}
          onDelete={handleDeleteGroup}
        />

        {/* Access Control Modal */}
        <AccessControlModal
          isOpen={isAccessControlOpen}
          onClose={() => setIsAccessControlOpen(false)}
          knowledgeBaseId={selectedKnowledgeBaseId || ""}
          onSave={handleSaveAccessControl}
        />

        {/* Default Permissions Modal */}
        <DefaultPermissionsModal
          isOpen={isDefaultPermissionsOpen}
          onClose={() => setIsDefaultPermissionsOpen(false)}
          onSave={handleSaveDefaultPermissions}
        />

        {/* File Upload Modal */}
        <FileUploadModal
          isOpen={isFileUploadOpen}
          onClose={() => setIsFileUploadOpen(false)}
          knowledgeBaseId={selectedKnowledgeBaseForUpload || ""}
          onUpload={handleFileUpload}
        />
      </SidebarInset>
    </SidebarProvider>
  )
}
