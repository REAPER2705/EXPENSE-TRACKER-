import React from 'react'
import { useForm } from 'react-hook-form'
import { EXPENSE_CATEGORIES } from '../../constants/categories'
import { todayISO } from '../../utils/formatDate'

/**
 * ExpenseForm — used for both create and edit.
 *
 * Props:
 *   onSubmit       — async (data) => void
 *   defaultValues  — pre-fill when editing
 *   loading        — disables submit while saving
 *   onCancel       — called when Cancel is clicked
 */
export default function ExpenseForm({ onSubmit, defaultValues, loading, onCancel }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: defaultValues || { date: todayISO() },
  })

  const isEdit = Boolean(defaultValues)

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">

      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
        <input
          type="text"
          placeholder="e.g. Lunch, Groceries"
          className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
            errors.title ? 'border-red-400 bg-red-50' : 'border-gray-300'
          }`}
          {...register('title', { required: 'Title is required' })}
        />
        {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>}
      </div>

      {/* Amount */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
        <input
          type="number"
          step="0.01"
          min="0.01"
          placeholder="0.00"
          className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
            errors.amount ? 'border-red-400 bg-red-50' : 'border-gray-300'
          }`}
          {...register('amount', {
            required: 'Amount is required',
            validate: (v) => Number(v) > 0 || 'Amount must be greater than 0',
          })}
        />
        {errors.amount && <p className="text-xs text-red-500 mt-1">{errors.amount.message}</p>}
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
        <select
          className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white ${
            errors.category ? 'border-red-400 bg-red-50' : 'border-gray-300'
          }`}
          {...register('category', { required: 'Category is required' })}
        >
          <option value="">Select category</option>
          {EXPENSE_CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
        {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category.message}</p>}
      </div>

      {/* Date */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
        <input
          type="date"
          className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
            errors.date ? 'border-red-400 bg-red-50' : 'border-gray-300'
          }`}
          {...register('date', { required: 'Date is required' })}
        />
        {errors.date && <p className="text-xs text-red-500 mt-1">{errors.date.message}</p>}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-1">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={loading}
          className="flex-1 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading && (
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          )}
          {isEdit ? 'Update Expense' : 'Add Expense'}
        </button>
      </div>
    </form>
  )
}
