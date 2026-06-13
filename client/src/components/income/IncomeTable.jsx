import React, { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { INCOME_SOURCES } from '../../constants/categories'
import { formatCurrency } from '../../utils/formatCurrency'
import { formatDate } from '../../utils/formatDate'
import ConfirmDialog from '../common/ConfirmDialog'

export default function IncomeTable({ income, currency, onEdit, onDelete }) {
  const [deleteTarget, setDeleteTarget] = useState(null)

  if (income.length === 0) {
    return (
      <div className="text-center py-14">
        <p className="text-gray-400 text-sm">No income records found.</p>
        <p className="text-gray-300 text-xs mt-1">Click "Add Income" to get started.</p>
      </div>
    )
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Source</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Date</th>
              <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Amount</th>
              <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {income.map((inc) => {
              const src = INCOME_SOURCES.find((s) => s.value === inc.source)
              return (
                <tr key={inc.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-3 py-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                      {src?.label || inc.source}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-gray-500">{formatDate(inc.date)}</td>
                  <td className="px-3 py-3 text-right font-semibold text-green-600">
                    +{formatCurrency(inc.amount, currency)}
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => onEdit(inc)}
                        className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                        aria-label="Edit income"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(inc.id)}
                        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        aria-label="Delete income"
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
        message="Are you sure you want to delete this income record? This action cannot be undone."
      />
    </>
  )
}
