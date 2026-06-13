import React from 'react'
import { ArrowDownCircle, ArrowUpCircle } from 'lucide-react'
import { formatCurrency } from '../../utils/formatCurrency'
import { formatDate } from '../../utils/formatDate'

/**
 * RecentTransactions
 *
 * Props:
 *   transactions — array from GET /api/dashboard recentTransactions
 *   currency     — user's preferredCurrency e.g. 'INR'
 */
export default function RecentTransactions({ transactions = [], currency }) {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <p className="text-gray-400 text-sm">No transactions yet.</p>
        <p className="text-gray-300 text-xs mt-1">
          Add an expense or income to get started.
        </p>
      </div>
    )
  }

  return (
    <ul className="divide-y divide-gray-50">
      {transactions.map((tx) => {
        const isExpense = tx.type === 'expense'
        return (
          <li
            key={`${tx.type}-${tx.id}`}
            className="flex items-center justify-between py-3 gap-3"
          >
            {/* Icon + Label */}
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`p-2 rounded-full shrink-0 ${
                  isExpense ? 'bg-red-50' : 'bg-green-50'
                }`}
              >
                {isExpense ? (
                  <ArrowDownCircle size={18} className="text-red-500" />
                ) : (
                  <ArrowUpCircle size={18} className="text-green-500" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">
                  {isExpense ? tx.title : tx.source}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {formatDate(tx.date)}&nbsp;·&nbsp;
                  <span
                    className={`capitalize font-medium ${
                      isExpense ? 'text-red-400' : 'text-green-500'
                    }`}
                  >
                    {isExpense ? tx.category : 'income'}
                  </span>
                </p>
              </div>
            </div>

            {/* Amount */}
            <span
              className={`text-sm font-semibold shrink-0 ${
                isExpense ? 'text-red-500' : 'text-green-600'
              }`}
            >
              {isExpense ? '−' : '+'}
              {formatCurrency(tx.amount, currency)}
            </span>
          </li>
        )
      })}
    </ul>
  )
}
