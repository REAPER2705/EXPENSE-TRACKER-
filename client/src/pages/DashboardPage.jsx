import React, { useEffect, useState } from 'react'
import { TrendingUp, TrendingDown, Wallet, AlertCircle, RefreshCw } from 'lucide-react'
import Card from '../components/common/Card'
import Loader from '../components/common/Loader'
import SummaryCard from '../components/dashboard/SummaryCard'
import RecentTransactions from '../components/dashboard/RecentTransactions'
import QuickActions from '../components/dashboard/QuickActions'
import { dashboardService } from '../services/dashboardService'
import { formatCurrency } from '../utils/formatCurrency'
import { useAuth } from '../hooks/useAuth'

export default function DashboardPage() {
  const { user }                    = useAuth()
  const currency                    = user?.preferredCurrency || 'INR'

  const [data,    setData]    = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  const fetchDashboard = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await dashboardService.getDashboard()
      setData(res.data)
    } catch (err) {
      setError(err.message || 'Failed to load dashboard data.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboard()
  }, [])

  // ── Loading ──────────────────────────────────────────────────────────────
  if (loading) {
    return <Loader text="Loading dashboard…" />
  }

  // ── Error ────────────────────────────────────────────────────────────────
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <div className="bg-red-50 p-4 rounded-full">
          <AlertCircle size={32} className="text-red-400" />
        </div>
        <p className="text-gray-600 text-sm">{error}</p>
        <button
          onClick={fetchDashboard}
          className="flex items-center gap-2 text-sm text-blue-600 hover:underline"
        >
          <RefreshCw size={14} />
          Try again
        </button>
      </div>
    )
  }

  const {
    totalIncome       = 0,
    totalExpenses     = 0,
    balance           = 0,
    recentTransactions = [],
  } = data || {}

  const isEmpty = totalIncome === 0 && totalExpenses === 0

  return (
    <div className="space-y-6">

      {/* ── Greeting ──────────────────────────────────────────────────── */}
      <div>
        <h2 className="text-xl font-bold text-gray-800">
          Hello, {user?.name?.split(' ')[0] || 'there'} 👋
        </h2>
        <p className="text-sm text-gray-500 mt-0.5">
          Here's your financial summary.
        </p>
      </div>

      {/* ── Summary Cards ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          title="Total Income"
          value={formatCurrency(totalIncome, currency)}
          icon={TrendingUp}
          color="green"
        />
        <SummaryCard
          title="Total Expenses"
          value={formatCurrency(totalExpenses, currency)}
          icon={TrendingDown}
          color="red"
        />
        <SummaryCard
          title="Balance"
          value={formatCurrency(balance, currency)}
          icon={Wallet}
          color={balance >= 0 ? 'blue' : 'red'}
        />
      </div>

      {/* ── Quick Actions ──────────────────────────────────────────────── */}
      <Card title="Quick Actions">
        <QuickActions />
      </Card>

      {/* ── Recent Transactions ───────────────────────────────────────── */}
      <Card title="Recent Transactions">
        {isEmpty ? (
          <div className="flex flex-col items-center justify-center py-10 text-center gap-3">
            <div className="bg-gray-100 p-4 rounded-full">
              <Wallet size={28} className="text-gray-400" />
            </div>
            <p className="text-gray-500 text-sm font-medium">No transactions yet</p>
            <p className="text-gray-400 text-xs">
              Use Quick Actions above to add your first expense or income.
            </p>
          </div>
        ) : (
          <RecentTransactions
            transactions={recentTransactions}
            currency={currency}
          />
        )}
      </Card>

    </div>
  )
}
