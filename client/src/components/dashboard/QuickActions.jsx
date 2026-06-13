import React from 'react'
import { useNavigate } from 'react-router-dom'
import { PlusCircle, TrendingUp } from 'lucide-react'
import { ROUTES } from '../../constants/routes'

/**
 * QuickActions — shortcut buttons shown on the dashboard.
 */
export default function QuickActions() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={() => navigate(ROUTES.EXPENSES)}
        className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
      >
        <PlusCircle size={16} />
        Add Expense
      </button>
      <button
        onClick={() => navigate(ROUTES.INCOME)}
        className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
      >
        <TrendingUp size={16} />
        Add Income
      </button>
    </div>
  )
}
