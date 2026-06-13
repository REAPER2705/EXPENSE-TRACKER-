import { useState, useEffect, useCallback } from 'react'
import { toast } from 'react-toastify'
import { expenseService } from '../services/expenseService'

export function useExpenses() {
  const [expenses, setExpenses] = useState([])
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState(null)

  const fetchExpenses = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await expenseService.getAll()
      setExpenses(res.expenses || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchExpenses() }, [fetchExpenses])

  const addExpense = async (payload) => {
    const res = await expenseService.create(payload)
    setExpenses((prev) => [res.expense, ...prev])
    toast.success('Expense added')
    return res.expense
  }

  const updateExpense = async (id, payload) => {
    const res = await expenseService.update(id, payload)
    setExpenses((prev) => prev.map((e) => (e.id === id ? res.expense : e)))
    toast.success('Expense updated')
    return res.expense
  }

  const deleteExpense = async (id) => {
    await expenseService.remove(id)
    setExpenses((prev) => prev.filter((e) => e.id !== id))
    toast.success('Expense deleted')
  }

  const totalExpenses = expenses.reduce((s, e) => s + Number(e.amount), 0)

  return {
    expenses,
    loading,
    error,
    fetchExpenses,
    addExpense,
    updateExpense,
    deleteExpense,
    totalExpenses,
  }
}
