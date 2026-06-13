import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { Wallet, ArrowRight } from 'lucide-react'
import { profileService } from '../services/profileService'
import { useAuth } from '../hooks/useAuth'
import { CURRENCIES } from '../constants/currencies'
import { ROUTES } from '../constants/routes'

export default function OnboardingPage() {
  const { user, updateUser } = useAuth()
  const navigate             = useNavigate()
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      monthlyIncome:     '',
      preferredCurrency: 'INR',
    },
  })

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      const res = await profileService.updateProfile({
        monthlyIncome:     Number(data.monthlyIncome) || 0,
        preferredCurrency: data.preferredCurrency,
        // Mark onboarding complete so the app stops redirecting here
        onboarded: true,
      })
      updateUser(res.user)
      toast.success('Welcome! Your account is all set.')
      navigate(ROUTES.DASHBOARD, { replace: true })
    } catch (err) {
      toast.error(err.message || 'Could not save your preferences. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSkip = () => {
    // User can skip — mark onboarded so they aren't redirected again
    profileService
      .updateProfile({ onboarded: true })
      .then((res) => updateUser(res.user))
      .catch(() => {})
    navigate(ROUTES.DASHBOARD, { replace: true })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8">

        {/* Logo + Step indicator */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Wallet size={18} className="text-white" />
            </div>
            <span className="font-bold text-gray-800">Expense Tracker</span>
          </div>
          <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
            Step 1 of 1
          </span>
        </div>

        {/* Heading */}
        <div className="mb-7">
          <h1 className="text-xl font-bold text-gray-800">
            Welcome, {user?.name?.split(' ')[0] || 'there'} 👋
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Set up your preferences to personalise your dashboard.
            You can change these anytime in Profile settings.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">

          {/* Monthly Income */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Monthly Income{' '}
              <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 50000"
              className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                errors.monthlyIncome ? 'border-red-400 bg-red-50' : 'border-gray-300'
              }`}
              {...register('monthlyIncome', {
                validate: (v) =>
                  v === '' || Number(v) >= 0 || 'Income cannot be negative',
              })}
            />
            {errors.monthlyIncome && (
              <p className="text-xs text-red-500 mt-1">{errors.monthlyIncome.message}</p>
            )}
            <p className="text-xs text-gray-400 mt-1">
              Used to calculate your savings percentage on the dashboard.
            </p>
          </div>

          {/* Preferred Currency */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Preferred Currency
            </label>
            <select
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              {...register('preferredCurrency', { required: true })}
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>{c.label}</option>
              ))}
            </select>
            <p className="text-xs text-gray-400 mt-1">
              All amounts will be displayed in this currency.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium py-3 rounded-xl transition-colors text-sm"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Go to Dashboard
                  <ArrowRight size={15} />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleSkip}
              className="text-sm text-gray-400 hover:text-gray-600 transition-colors text-center"
            >
              Skip for now
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
