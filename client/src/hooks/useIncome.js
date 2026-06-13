import { useState, useEffect, useCallback } from 'react'
import { toast } from 'react-toastify'
import { incomeService } from '../services/incomeService'

export function useIncome() {
  const [income,  setIncome]  = useState([])
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)

  const fetchIncome = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await incomeService.getAll()
      setIncome(res.income || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchIncome() }, [fetchIncome])

  const addIncome = async (payload) => {
    const res = await incomeService.create(payload)
    setIncome((prev) => [res.income, ...prev])
    toast.success('Income added')
    return res.income
  }

  const updateIncome = async (id, payload) => {
    const res = await incomeService.update(id, payload)
    setIncome((prev) => prev.map((i) => (i.id === id ? res.income : i)))
    toast.success('Income updated')
    return res.income
  }

  const deleteIncome = async (id) => {
    await incomeService.remove(id)
    setIncome((prev) => prev.filter((i) => i.id !== id))
    toast.success('Income deleted')
  }

  const totalIncome = income.reduce((s, i) => s + Number(i.amount), 0)

  return {
    income,
    loading,
    error,
    fetchIncome,
    addIncome,
    updateIncome,
    deleteIncome,
    totalIncome,
  }
}
