"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { MainNav } from "@/components/navigations/main-nav"
import { Sidebar } from "@/components/navigations/sidebar"
import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const isMobile = useIsMobile()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  // Close sidebar by default on mobile
  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false)
    } else {
      setSidebarOpen(true)
    }
  }, [isMobile])

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  return (
    <div className="min-h-screen bg-background">
      <MainNav onMenuClick={toggleSidebar} />
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <main
        className={cn(
          "pt-16 min-h-screen transition-all duration-300",
          sidebarOpen && !isMobile ? "md:ml-[240px] lg:ml-[240px]" : "pl-0",
          sidebarOpen && !isMobile && "xl:pl-[72px]",
        )}
      >
        {children}
      </main>
    </div>
  )
}
