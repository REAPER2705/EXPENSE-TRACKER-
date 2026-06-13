import React, { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { EXPENSE_CATEGORIES } from '../../constants/categories'
import { formatCurrency } from '../../utils/formatCurrency'
import { formatDate } from '../../utils/formatDate'
import ConfirmDialog from '../common/ConfirmDialog'

/**
 * ExpenseTable
 *
 * Props:
 *   expenses  — array of expense records
 *   currency  — user's preferred currency
 *   onEdit    — (expense) => void
 *   onDelete  — (id) => void
 */
export default function ExpenseTable({ expenses, currency, onEdit, onDelete }) {
  const [deleteTarget, setDeleteTarget] = useState(null)

  if (expenses.length === 0) {
    return (
      <div className="text-center py-14">
        <p className="text-gray-400 text-sm">No expenses found.</p>
        <p className="text-gray-300 text-xs mt-1">Click "Add Expense" to get started.</p>
      </div>
    )
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Title</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Category</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Date</th>
              <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Amount</th>
              <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {expenses.map((exp) => {
              const cat = EXPENSE_CATEGORIES.find((c) => c.value === exp.category)
              return (
                <tr key={exp.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-3 py-3 font-medium text-gray-800">{exp.title}</td>
                  <td className="px-3 py-3">
                    <span
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-white"
                      style={{ backgroundColor: cat?.color || '#94a3b8' }}
                    >
                      {cat?.label || exp.category}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-gray-500">{formatDate(exp.date)}</td>
                  <td className="px-3 py-3 text-right font-semibold text-red-500">
                    −{formatCurrency(exp.amount, currency)}
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => onEdit(exp)}
                        className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                        aria-label="Edit expense"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(exp.id)}
                        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        aria-label="Delete expense"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => onDelete(deleteTarget)}
        message="Are you sure you want to delete this expense? This action cannot be undone."
      />
    </>
  )
}
