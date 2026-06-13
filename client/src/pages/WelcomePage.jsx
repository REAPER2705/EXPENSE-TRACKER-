import React from 'react'
import { Link } from 'react-router-dom'
import {
  Wallet,
  TrendingUp,
  BarChart2,
  ShieldCheck,
  Receipt,
  ArrowRight,
} from 'lucide-react'
import { ROUTES } from '../constants/routes'

const FEATURES = [
  {
    icon:  Receipt,
    title: 'Track Expenses',
    desc:  'Log every expense by category — food, travel, bills, shopping, entertainment.',
    color: 'bg-red-50 text-red-500',
  },
  {
    icon:  TrendingUp,
    title: 'Manage Income',
    desc:  'Record salary, freelance earnings, allowances, and any other income sources.',
    color: 'bg-green-50 text-green-500',
  },
  {
    icon:  BarChart2,
    title: 'Visual Analytics',
    desc:  'Understand spending patterns with pie charts and monthly bar charts.',
    color: 'bg-blue-50 text-blue-500',
  },
  {
    icon:  ShieldCheck,
    title: 'Secure & Private',
    desc:  'JWT authentication ensures your financial data stays private to you.',
    color: 'bg-purple-50 text-purple-500',
  },
]

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">

      {/* ── Top nav ─────────────────────────────────────────────────────── */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <Wallet size={20} className="text-white" />
          </div>
          <span className="font-bold text-gray-800 text-lg">Expense Tracker</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to={ROUTES.LOGIN}
            className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
          >
            Log in
          </Link>
          <Link
            to={ROUTES.SIGNUP}
            className="text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Sign up free
          </Link>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section className="text-center px-6 pt-16 pb-20 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
          <Wallet size={13} />
          Personal Finance Made Simple
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-5">
          Take control of your{' '}
          <span className="text-blue-600">finances</span>{' '}
          today
        </h1>

        <p className="text-lg text-gray-500 mb-10 max-w-xl mx-auto">
          Track income and expenses, visualise spending patterns, and stay on top
          of your budget — all in one clean, intuitive dashboard.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to={ROUTES.SIGNUP}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors text-sm shadow-lg shadow-blue-200"
          >
            Get started — it&apos;s free
            <ArrowRight size={16} />
          </Link>
          <Link
            to={ROUTES.LOGIN}
            className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors"
          >
            Already have an account? Log in →
          </Link>
        </div>
      </section>

      {/* ── Features ────────────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <h2 className="text-center text-2xl font-bold text-gray-800 mb-10">
          Everything you need to manage your money
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <div className={`inline-flex p-3 rounded-xl mb-4 ${color}`}>
                <Icon size={20} />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="text-center pb-8 text-xs text-gray-400">
        Built with React · Node.js · Express · JWT
      </footer>
    </div>
  )
}
