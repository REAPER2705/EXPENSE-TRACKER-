import React from 'react'
import { Wallet } from 'lucide-react'

/**
 * Shared card wrapper used by Login, Signup and ForgotPassword pages.
 */
export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="bg-blue-600 p-2 rounded-xl">
            <Wallet size={22} className="text-white" />
          </div>
          <span className="font-bold text-gray-800 text-xl">Expense Tracker</span>
        </div>

        {/* Heading */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>

        {children}
      </div>
    </div>
  )
}
