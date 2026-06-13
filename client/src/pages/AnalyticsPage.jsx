import React, { useEffect, useState } from 'react'
import { AlertCircle, RefreshCw, BarChart2 } from 'lucide-react'
import Card from '../components/common/Card'
import Loader from '../components/common/Loader'
import ExpensePieChart from '../components/analytics/ExpensePieChart'
import MonthlyBarChart from '../components/analytics/MonthlyBarChart'
import { analyticsService } from '../services/analyticsService'
import { formatCurrency } from '../utils/formatCurrency'
import { useAuth } from '../hooks/useAuth'
import { EXPENSE_CATEGORIES } from '../constants/categories'

export default function AnalyticsPage() {
  const { user }    = useAuth()
  const currency    = user?.preferredCurrency || 'INR'

  const [data,    setData]    = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  const fetchAnalytics = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await analyticsService.getAnalytics()
      setData(res.data)
    } catch (err) {
      setError(err.message || 'Failed to load analytics.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchAnalytics() }, [])

  // ── Loading ──────────────────────────────────────────────────────────────
  if (loading) return <Loader text="Loading analytics…" />

  // ── Error ────────────────────────────────────────────────────────────────
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <div className="bg-red-50 p-4 rounded-full">
          <AlertCircle size={32} className="text-red-400" />
        </div>
        <p className="text-gray-600 text-sm">{error}</p>
        <button
          onClick={fetchAnalytics}
          className="flex items-center gap-2 text-sm text-blue-600 hover:underline"
        >
          <RefreshCw size={14} /> Try again
        </button>
      </div>
    )
  }

  const categoryBreakdown = data?.categoryBreakdown || {}
  const monthlyExpenses   = data?.monthlyExpenses   || {}

  const hasCategories = Object.keys(categoryBreakdown).length > 0
  const hasMonthly    = Object.keys(monthlyExpenses).length > 0
  const isEmpty       = !hasCategories && !hasMonthly

  // Total spending derived from category breakdown
  const totalSpending = Object.values(categoryBreakdown)
    .reduce((sum, v) => sum + Number(v), 0)

  // ── Empty state ──────────────────────────────────────────────────────────
  if (isEmpty) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <div className="bg-gray-100 p-5 rounded-full">
          <BarChart2 size={36} className="text-gray-400" />
        </div>
        <p className="text-gray-500 text-base font-medium">No analytics data yet</p>
        <p className="text-gray-400 text-sm text-center max-w-xs">
          Add some expenses first to see your spending breakdowns here.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">

      {/* ── Heading ───────────────────────────────────────────────────── */}
      <div>
        <h2 className="text-xl font-bold text-gray-800">Analytics</h2>
        <p className="text-sm text-gray-500 mt-0.5">
          Total spending:{' '}
          <span className="font-semibold text-red-500">
            {formatCurrency(totalSpending, currency)}
          </span>
        </p>
      </div>

      {/* ── Charts row — stacks on mobile, side by side on lg ─────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Pie Chart */}
        <Card title="Spending by Category">
          <ExpensePieChart
            categoryBreakdown={categoryBreakdown}
            currency={currency}
          />
        </Card>

        {/* Bar Chart */}
        <Card title="Monthly Expenses">
          <MonthlyBarChart
            monthlyExpenses={monthlyExpenses}
            currency={currency}
          />
        </Card>
      </div>

      {/* ── Category breakdown table ───────────────────────────────────── */}
      {hasCategories && (
        <Card title="Category Breakdown">
          <div className="space-y-3">
            {Object.entries(categoryBreakdown)
              .sort(([, a], [, b]) => Number(b) - Number(a))
              .map(([key, value]) => {
                const cat        = EXPENSE_CATEGORIES.find((c) => c.value === key)
                const pct        = totalSpending > 0
                  ? ((Number(value) / totalSpending) * 100).toFixed(1)
                  : 0
                const color      = cat?.color || '#94a3b8'
                const label      = cat?.label || key

                return (
                  <div key={key}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: color }}
                        />
                        <span className="text-sm font-medium text-gray-700 capitalize">
                          {label}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-400">{pct}%</span>
                        <span className="text-sm font-semibold text-gray-800">
                          {formatCurrency(value, currency)}
                        </span>
                      </div>
                    </div>
                    {/* Progress bar */}
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div
                        className="h-1.5 rounded-full transition-all duration-500"
                        style={{ width: `${pct}%`, backgroundColor: color }}
                      />
                    </div>
                  </div>
                )
              })}
          </div>
        </Card>
      )}

    </div>
  )
}
