
import { useState, useEffect } from "react";

import { Outlet } from "react-router-dom";

import Sidebar from "@/components/common/Sidebar";
import Header from "@/components/common/Header";

export default function MainLayout() {
  // Desktop sidebar state
  const [sidebarCollapsed, setSidebarCollapsed] =
    useState(false);

  // Mobile sidebar state
  const [mobileSidebarOpen, setMobileSidebarOpen] =
    useState(false);

  // Toggle desktop sidebar
  function toggleSidebar() {
    setSidebarCollapsed((previous) => !previous);
  }

  // Close mobile sidebar
  function closeMobileSidebar() {
    setMobileSidebarOpen(false);
  }

  // Close mobile sidebar using Escape
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileSidebarOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  // Close mobile sidebar when switching to desktop
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 768) {
        setMobileSidebarOpen(false);
      }
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, []);

  return (
    <div className="flex min-h-screen bg-background">

      {/* Responsive Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        onToggleCollapse={toggleSidebar}
        onMobileClose={closeMobileSidebar}
      />

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">

        {/* Header */}
        <Header />

        {/* Page Content */}
        <main className="min-w-0 flex-1 p-4 sm:p-5 lg:p-6">
          <Outlet />
        </main>

      </div>

    </div>
  );
}
