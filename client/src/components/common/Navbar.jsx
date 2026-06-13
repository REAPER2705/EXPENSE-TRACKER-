import React from 'react'
import { Menu, Wallet, Bell } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { ROUTES } from '../../constants/routes'

// Map route paths to human-readable page titles
const PAGE_TITLES = {
  [ROUTES.DASHBOARD]: 'Dashboard',
  [ROUTES.EXPENSES]:  'Expenses',
  [ROUTES.INCOME]:    'Income',
  [ROUTES.ANALYTICS]: 'Analytics',
  [ROUTES.PROFILE]:   'Profile',
  [ROUTES.ONBOARDING]: 'Setup your account',
}

/**
 * Navbar — top bar shown inside the authenticated layout.
 *
 * Props:
 *   onMenuClick  — toggles the mobile sidebar drawer
 */
export default function Navbar({ onMenuClick }) {
  const location  = useLocation()
  const pageTitle = PAGE_TITLES[location.pathname] || 'Expense Tracker'

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-100 h-16 flex items-center px-4 md:px-6 gap-4">
      {/* Hamburger — mobile only */}
      <button
        onClick={onMenuClick}
        className="md:hidden text-gray-500 hover:text-gray-700 transition-colors p-1 rounded-lg hover:bg-gray-100"
        aria-label="Open navigation menu"
      >
        <Menu size={22} />
      </button>

      {/* Mobile logo (hidden on desktop because sidebar shows it) */}
      <div className="flex items-center gap-2 md:hidden">
        <Wallet size={20} className="text-blue-600" />
        <span className="font-bold text-gray-800 text-base">Expense Tracker</span>
      </div>

      {/* Page title — desktop */}
      <h1 className="hidden md:block text-lg font-semibold text-gray-800">
        {pageTitle}
      </h1>

      {/* Right side spacer */}
      <div className="ml-auto flex items-center gap-3">
        {/* Notification bell — placeholder for future use */}
        <button
          className="text-gray-400 hover:text-gray-600 transition-colors p-1.5 rounded-lg hover:bg-gray-100"
          aria-label="Notifications"
        >
          <Bell size={18} />
        </button>
      </div>
    </header>
  )
}
