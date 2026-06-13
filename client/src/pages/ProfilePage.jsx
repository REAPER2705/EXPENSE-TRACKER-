import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { User, Lock, Mail, Eye, EyeOff, CheckCircle } from 'lucide-react'
import Card from '../components/common/Card'
import Loader from '../components/common/Loader'
import { profileService } from '../services/profileService'
import { useAuth } from '../hooks/useAuth'
import { CURRENCIES } from '../constants/currencies'
import { formatCurrency } from '../utils/formatCurrency'

// ── Section heading helper ─────────────────────────────────────────────────────
function SectionHeader({ icon: Icon, title }) {
  return (
    <div className="flex items-center gap-2 mb-5">
      <div className="bg-blue-50 p-2 rounded-lg">
        <Icon size={16} className="text-blue-600" />
      </div>
      <h3 className="text-base font-semibold text-gray-800">{title}</h3>
    </div>
  )
}

// ── Labelled info row for the read-only profile view ──────────────────────────
function InfoRow({ label, value }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-3 border-b border-gray-50 last:border-0">
      <span className="text-xs font-medium text-gray-400 uppercase tracking-wide sm:w-40 shrink-0">
        {label}
      </span>
      <span className="text-sm font-medium text-gray-800">{value || '—'}</span>
    </div>
  )
}

export default function ProfilePage() {
  const { user, updateUser } = useAuth()

  // ── Edit profile form ──────────────────────────────────────────────────────
  const [editLoading, setEditLoading] = useState(false)

  const {
    register:     regProfile,
    handleSubmit: handleProfile,
    formState:    { errors: profileErrors },
    reset:        resetProfile,
  } = useForm({
    defaultValues: {
      name:              user?.name              || '',
      monthlyIncome:     user?.monthlyIncome     || '',
      preferredCurrency: user?.preferredCurrency || 'INR',
    },
  })

  const onUpdateProfile = async (data) => {
    setEditLoading(true)
    try {
      const res = await profileService.updateProfile({
        name:              data.name.trim(),
        monthlyIncome:     Number(data.monthlyIncome),
        preferredCurrency: data.preferredCurrency,
      })
      updateUser(res.user)          // sync AuthContext so sidebar etc. update
      toast.success('Profile updated successfully!')
    } catch (err) {
      toast.error(err.message || 'Failed to update profile.')
    } finally {
      setEditLoading(false)
    }
  }

  // ── Change password form ───────────────────────────────────────────────────
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew,     setShowNew]     = useState(false)
  const [pwdLoading,  setPwdLoading]  = useState(false)
  const [pwdSuccess,  setPwdSuccess]  = useState(false)

  const {
    register:     regPwd,
    handleSubmit: handlePwd,
    formState:    { errors: pwdErrors },
    watch,
    reset:        resetPwd,
  } = useForm()

  const onChangePassword = async (data) => {
    setPwdLoading(true)
    setPwdSuccess(false)
    try {
      await profileService.changePassword({
        currentPassword: data.currentPassword,
        newPassword:     data.newPassword,
      })
      toast.success('Password changed successfully!')
      setPwdSuccess(true)
      resetPwd()
    } catch (err) {
      toast.error(err.message || 'Failed to change password.')
    } finally {
      setPwdLoading(false)
    }
  }

  if (!user) return <Loader text="Loading profile…" />

  const currencySymbol = CURRENCIES.find((c) => c.code === user.preferredCurrency)?.symbol || '₹'

  return (
    <div className="space-y-6 max-w-2xl">

      {/* ── Profile Info (read-only) ───────────────────────────────────── */}
      <Card>
        <SectionHeader icon={User} title="Your Profile" />

        {/* Avatar */}
        <div className="flex items-center gap-4 mb-6 pb-5 border-b border-gray-100">
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
            <span className="text-blue-600 font-bold text-2xl">
              {user.name?.charAt(0)?.toUpperCase() || 'U'}
            </span>
          </div>
          <div>
            <p className="font-semibold text-gray-800 text-base">{user.name}</p>
            <p className="text-sm text-gray-400">{user.email}</p>
          </div>
        </div>

        <InfoRow label="Full Name"          value={user.name} />
        <InfoRow label="Email"              value={user.email} />
        <InfoRow
          label="Monthly Income"
          value={formatCurrency(user.monthlyIncome || 0, user.preferredCurrency)}
        />
        <InfoRow
          label="Preferred Currency"
          value={`${user.preferredCurrency} (${currencySymbol})`}
        />
      </Card>

      {/* ── Edit Profile ──────────────────────────────────────────────── */}
      <Card>
        <SectionHeader icon={Mail} title="Edit Profile" />

        <form onSubmit={handleProfile(onUpdateProfile)} noValidate className="space-y-4">

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Your name"
              className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                profileErrors.name ? 'border-red-400 bg-red-50' : 'border-gray-300'
              }`}
              {...regProfile('name', {
                required:  'Name is required',
                minLength: { value: 2, message: 'Name must be at least 2 characters' },
              })}
            />
            {profileErrors.name && (
              <p className="text-xs text-red-500 mt-1">{profileErrors.name.message}</p>
            )}
          </div>

          {/* Monthly Income */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Monthly Income
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                profileErrors.monthlyIncome ? 'border-red-400 bg-red-50' : 'border-gray-300'
              }`}
              {...regProfile('monthlyIncome', {
                validate: (v) =>
                  v === '' || Number(v) >= 0 || 'Income cannot be negative',
              })}
            />
            {profileErrors.monthlyIncome && (
              <p className="text-xs text-red-500 mt-1">{profileErrors.monthlyIncome.message}</p>
            )}
          </div>

          {/* Preferred Currency */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Preferred Currency
            </label>
            <select
              className={`w-full border rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                profileErrors.preferredCurrency ? 'border-red-400 bg-red-50' : 'border-gray-300'
              }`}
              {...regProfile('preferredCurrency', { required: 'Please select a currency' })}
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>{c.label}</option>
              ))}
            </select>
            {profileErrors.preferredCurrency && (
              <p className="text-xs text-red-500 mt-1">{profileErrors.preferredCurrency.message}</p>
            )}
          </div>

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={() => resetProfile({
                name:              user.name              || '',
                monthlyIncome:     user.monthlyIncome     || '',
                preferredCurrency: user.preferredCurrency || 'INR',
              })}
              className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Reset
            </button>
            <button
              type="submit"
              disabled={editLoading}
              className="flex-1 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              {editLoading && (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              )}
              {editLoading ? 'Saving…' : 'Save Changes'}
            </button>
          </div>
        </form>
      </Card>

      {/* ── Change Password ────────────────────────────────────────────── */}
      <Card>
        <SectionHeader icon={Lock} title="Change Password" />

        {pwdSuccess && (
          <div className="flex items-center gap-2 bg-green-50 border border-green-100 text-green-700 text-sm rounded-lg px-4 py-3 mb-5">
            <CheckCircle size={16} className="shrink-0" />
            Password changed successfully.
          </div>
        )}

        <form onSubmit={handlePwd(onChangePassword)} noValidate className="space-y-4">

          {/* Current Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Current Password
            </label>
            <div className="relative">
              <input
                type={showCurrent ? 'text' : 'password'}
                placeholder="Enter current password"
                autoComplete="current-password"
                className={`w-full border rounded-lg px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                  pwdErrors.currentPassword ? 'border-red-400 bg-red-50' : 'border-gray-300'
                }`}
                {...regPwd('currentPassword', { required: 'Current password is required' })}
              />
              <button
                type="button"
                onClick={() => setShowCurrent((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label={showCurrent ? 'Hide password' : 'Show password'}
              >
                {showCurrent ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {pwdErrors.currentPassword && (
              <p className="text-xs text-red-500 mt-1">{pwdErrors.currentPassword.message}</p>
            )}
          </div>

          {/* New Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              New Password
            </label>
            <div className="relative">
              <input
                type={showNew ? 'text' : 'password'}
                placeholder="Min. 8 characters"
                autoComplete="new-password"
                className={`w-full border rounded-lg px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                  pwdErrors.newPassword ? 'border-red-400 bg-red-50' : 'border-gray-300'
                }`}
                {...regPwd('newPassword', {
                  required:  'New password is required',
                  minLength: { value: 8, message: 'Password must be at least 8 characters' },
                  validate:  (v) =>
                    v !== watch('currentPassword') || 'New password must differ from current',
                })}
              />
              <button
                type="button"
                onClick={() => setShowNew((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label={showNew ? 'Hide password' : 'Show password'}
              >
                {showNew ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {pwdErrors.newPassword && (
              <p className="text-xs text-red-500 mt-1">{pwdErrors.newPassword.message}</p>
            )}
          </div>

          {/* Confirm New Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm New Password
            </label>
            <input
              type={showNew ? 'text' : 'password'}
              placeholder="Repeat new password"
              autoComplete="new-password"
              className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                pwdErrors.confirmPassword ? 'border-red-400 bg-red-50' : 'border-gray-300'
              }`}
              {...regPwd('confirmPassword', {
                required: 'Please confirm your new password',
                validate: (v) =>
                  v === watch('newPassword') || 'Passwords do not match',
              })}
            />
            {pwdErrors.confirmPassword && (
              <p className="text-xs text-red-500 mt-1">{pwdErrors.confirmPassword.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={pwdLoading}
            className="w-full py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {pwdLoading && (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            )}
            {pwdLoading ? 'Changing…' : 'Change Password'}
          </button>
        </form>
      </Card>

    </div>
  )
}
