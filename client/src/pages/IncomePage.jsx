import React, { useState } from 'react'
import { PlusCircle, AlertCircle, RefreshCw, TrendingUp } from 'lucide-react'
import { toast } from 'react-toastify'
import Card from '../components/common/Card'
import Loader from '../components/common/Loader'
import Modal from '../components/common/Modal'
import IncomeForm from '../components/income/IncomeForm'
import IncomeTable from '../components/income/IncomeTable'
import { useIncome } from '../hooks/useIncome'
import { useAuth } from '../hooks/useAuth'
import { formatCurrency } from '../utils/formatCurrency'

export default function IncomePage() {
  const { user }                       = useAuth()
  const currency                       = user?.preferredCurrency || 'INR'
  const { income, loading, error, fetchIncome,
          addIncome, updateIncome, deleteIncome,
          totalIncome }                = useIncome()

  const [modalOpen,  setModalOpen]  = useState(false)
  const [editTarget, setEditTarget] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const openAdd    = () => { setEditTarget(null); setModalOpen(true) }
  const openEdit   = (inc) => { setEditTarget(inc); setModalOpen(true) }
  const closeModal = () => { setModalOpen(false); setEditTarget(null) }

  const handleSubmit = async (data) => {
    setSubmitting(true)
    try {
      if (editTarget) {
        await updateIncome(editTarget.id, data)
      } else {
        await addIncome(data)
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
      await deleteIncome(id)
    } catch (err) {
      toast.error(err.message || 'Could not delete income record.')
    }
  }

  // ── Loading ──────────────────────────────────────────────────────────────
  if (loading) return <Loader text="Loading income…" />

  // ── Error ────────────────────────────────────────────────────────────────
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <AlertCircle size={32} className="text-red-400" />
        <p className="text-gray-600 text-sm">{error}</p>
        <button
          onClick={fetchIncome}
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
            <h2 className="text-xl font-bold text-gray-800">Income</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              Total: <span className="font-semibold text-green-600">{formatCurrency(totalIncome, currency)}</span>
            </p>
          </div>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
          >
            <PlusCircle size={16} />
            Add Income
          </button>
        </div>

        {/* ── Table ───────────────────────────────────────────────────── */}
        <Card>
          {income.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <div className="bg-gray-100 p-4 rounded-full">
                <TrendingUp size={28} className="text-gray-400" />
              </div>
              <p className="text-gray-500 text-sm font-medium">No income records yet</p>
              <button
                onClick={openAdd}
                className="text-blue-600 text-sm hover:underline"
              >
                Add your first income
              </button>
            </div>
          ) : (
            <IncomeTable
              income={income}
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
        title={editTarget ? 'Edit Income' : 'Add Income'}
      >
        <IncomeForm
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
