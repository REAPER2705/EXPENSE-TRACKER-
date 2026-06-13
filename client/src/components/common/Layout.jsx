import React, { useState } from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

/**
 * Layout — authenticated shell.
 *
 * Renders:
 *   ┌─────────────┬────────────────────────────────────┐
 *   │             │  Navbar                            │
 *   │  Sidebar    ├────────────────────────────────────┤
 *   │  (desktop)  │  <children>                        │
 *   └─────────────┴────────────────────────────────────┘
 *
 * On mobile the sidebar collapses into a drawer toggled by the Navbar hamburger.
 */
export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar handles its own desktop/mobile rendering */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main area */}
      <div className="flex flex-col flex-1 min-w-0">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 md:p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
