import React, { useState } from 'react'
import { PlusCircle, AlertCircle, RefreshCw, Receipt } from 'lucide-react'
import { toast } from 'react-toastify'
import Card from '../components/common/Card'
import Loader from '../components/common/Loader'
import Modal from '../components/common/Modal'
import ExpenseForm from '../components/expenses/ExpenseForm'
import ExpenseTable from '../components/expenses/ExpenseTable'
import { useExpenses } from '../hooks/useExpenses'
import { useAuth } from '../hooks/useAuth'
import { formatCurrency } from '../utils/formatCurrency'

export default function ExpensesPage() {
  const { user }                        = useAuth()
  const currency                        = user?.preferredCurrency || 'INR'
  const { expenses, loading, error, fetchExpenses,
          addExpense, updateExpense, deleteExpense,
          totalExpenses }               = useExpenses()

  const [modalOpen,    setModalOpen]    = useState(false)
  const [editTarget,   setEditTarget]   = useState(null)   // expense being edited
  const [submitting,   setSubmitting]   = useState(false)

  const openAdd  = () => { setEditTarget(null); setModalOpen(true) }
  const openEdit = (exp) => { setEditTarget(exp); setModalOpen(true) }
  const closeModal = () => { setModalOpen(false); setEditTarget(null) }

  const handleSubmit = async (data) => {
    setSubmitting(true)
    try {
      if (editTarget) {
        await updateExpense(editTarget.id, data)
      } else {
        await addExpense(data)
      }
      closeModal()
    } catch (err) {
      toast.error(err.message || 'Something went wrong.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteExpense(id)
    } catch (err) {
      toast.error(err.message || 'Could not delete expense.')
    }
  }

  // ── Loading ──────────────────────────────────────────────────────────────
  if (loading) return <Loader text="Loading expenses…" />

  // ── Error ────────────────────────────────────────────────────────────────
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <AlertCircle size={32} className="text-red-400" />
        <p className="text-gray-600 text-sm">{error}</p>
        <button
          onClick={fetchExpenses}
          className="flex items-center gap-2 text-sm text-blue-600 hover:underline"
        >
          <RefreshCw size={14} /> Try again
        </button>
      </div>
    )
  }

  return (
    <>
      <div className="space-y-5">

        {/* ── Header ──────────────────────────────────────────────────── */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Expenses</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              Total: <span className="font-semibold text-red-500">{formatCurrency(totalExpenses, currency)}</span>
            </p>
          </div>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
          >
            <PlusCircle size={16} />
            Add Expense
          </button>
        </div>

        {/* ── Table ───────────────────────────────────────────────────── */}
        <Card>
          {expenses.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <div className="bg-gray-100 p-4 rounded-full">
                <Receipt size={28} className="text-gray-400" />
              </div>
              <p className="text-gray-500 text-sm font-medium">No expenses yet</p>
              <button
                onClick={openAdd}
                className="text-blue-600 text-sm hover:underline"
              >
                Add your first expense
              </button>
            </div>
          ) : (
            <ExpenseTable
              expenses={expenses}
              currency={currency}
              onEdit={openEdit}
              onDelete={handleDelete}
            />
          )}
        </Card>
      </div>

      {/* ── Modal ───────────────────────────────────────────────────────── */}
      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title={editTarget ? 'Edit Expense' : 'Add Expense'}
      >
        <ExpenseForm
          key={editTarget?.id ?? 'new'}
          onSubmit={handleSubmit}
          defaultValues={editTarget || undefined}
          loading={submitting}
          onCancel={closeModal}
        />
      </Modal>
    </>
  )
}
