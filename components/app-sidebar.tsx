"use client"

import {
  Plus,
  TestTube,
  CheckCircle,
  Download,
  Upload,
  RefreshCw,
  Settings,
  Wrench,
  Home,
  BarChart3,
  FileText,
  Target,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"

interface AppSidebarProps {
  activeMenu: string
  onMenuChange: (menu: string) => void
  onAddNewTool?: () => void
  onAddNewIntent?: () => void
  onImportTools?: () => void
}

const navigationItems = [
  {
    id: "dashboard",
    title: "Dashboard",
    icon: Home,
  },
  {
    id: "tools",
    title: "Tools",
    icon: Wrench,
  },
  {
    id: "intents",
    title: "Intent Management",
    icon: Target,
  },
  {
    id: "knowledge-base",
    title: "Knowledge Base",
    icon: FileText,
  },
  {
    id: "user-management",
    title: "User Management",
    icon: Target,
  },
  {
    id: "analytics",
    title: "Analytics",
    icon: BarChart3,
  },
  {
    id: "documentation",
    title: "Documentation",
    icon: FileText,
  },
  {
    id: "settings",
    title: "Settings",
    icon: Settings,
  },
]

export function AppSidebar({ activeMenu, onMenuChange, onAddNewTool, onAddNewIntent, onImportTools }: AppSidebarProps) {
  const actionItems = [
    {
      title: "Add New Tool",
      icon: Plus,
      variant: "default" as const,
      onClick: onAddNewTool,
    },
    {
      title: "Add New Intent",
      icon: Target,
      variant: "outline" as const,
      onClick: onAddNewIntent,
    },
    {
      title: "Test Classification",
      icon: TestTube,
      variant: "outline" as const,
    },
    {
      title: "Validate All",
      icon: CheckCircle,
      variant: "outline" as const,
    },
    {
      title: "Export Schema",
      icon: Download,
      variant: "outline" as const,
    },
    {
      title: "Import Schema",
      icon: Upload,
      variant: "outline" as const,
      onClick: onImportTools,
    },
    {
      title: "Refresh",
      icon: RefreshCw,
      variant: "outline" as const,
    },
  ]

  return (
    <Sidebar variant="inset" className="bg-gray-50 border-r border-gray-200">
      <SidebarHeader className="border-b border-gray-200">
        <div className="flex items-center space-x-3 px-3 py-4">
          <div className="flex items-center justify-center w-10 h-10 bg-indigo-600 rounded-xl">
            <Wrench className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold text-gray-900">Tool Schema Manager</span>
            <span className="text-sm text-gray-600">Intent Classification Platform</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="bg-gray-50">
        {/* Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-gray-700 font-semibold px-3 py-2 text-xs uppercase tracking-wide">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    isActive={activeMenu === item.id}
                    className={`mx-2 rounded-lg hover:bg-gray-100 cursor-pointer ${
                      activeMenu === item.id
                        ? "bg-indigo-50 text-indigo-700 font-medium border-r-2 border-indigo-600"
                        : "text-gray-700"
                    }`}
                    onClick={() => onMenuChange(item.id)}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator className="bg-gray-200 mx-4" />

        {/* Quick Actions */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-gray-700 font-semibold px-3 py-2 text-xs uppercase tracking-wide">
            Quick Actions
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {actionItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    className={`mx-2 rounded-lg hover:bg-gray-100 ${
                      item.variant === "default"
                        ? "bg-orange-500 text-white hover:bg-orange-600 font-medium"
                        : "text-gray-700"
                    }`}
                    onClick={item.onClick}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="bg-gray-50 border-t border-gray-200">
        <div className="px-3 py-2">
          <div className="text-xs text-gray-500 text-center">v2.1.0 • Last updated: Jan 2025</div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
