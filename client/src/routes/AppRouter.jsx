import React, { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ROUTES } from '../constants/routes'
import ProtectedRoute from './ProtectedRoute'
import Layout from '../components/common/Layout'
import Loader from '../components/common/Loader'

// ── Lazy-load pages ───────────────────────────────────────────────────────────
const WelcomePage        = lazy(() => import('../pages/WelcomePage'))
const SignupPage         = lazy(() => import('../pages/SignupPage'))
const LoginPage          = lazy(() => import('../pages/LoginPage'))
const ForgotPasswordPage = lazy(() => import('../pages/ForgotPasswordPage'))
const OnboardingPage     = lazy(() => import('../pages/OnboardingPage'))
const DashboardPage      = lazy(() => import('../pages/DashboardPage'))
const ExpensesPage       = lazy(() => import('../pages/ExpensesPage'))
const IncomePage         = lazy(() => import('../pages/IncomePage'))
const AnalyticsPage      = lazy(() => import('../pages/AnalyticsPage'))
const ProfilePage        = lazy(() => import('../pages/ProfilePage'))

// Wrap a protected page: auth guard + layout shell
function ProtectedPage({ children }) {
  return (
    <ProtectedRoute>
      <Layout>{children}</Layout>
    </ProtectedRoute>
  )
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader fullScreen />}>
        <Routes>

          {/* ── Public ──────────────────────────────────────────────── */}
          <Route path={ROUTES.WELCOME}         element={<WelcomePage />} />
          <Route path={ROUTES.SIGNUP}          element={<SignupPage />} />
          <Route path={ROUTES.LOGIN}           element={<LoginPage />} />
          <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />

          {/* Onboarding has auth guard but no sidebar layout */}
          <Route
            path={ROUTES.ONBOARDING}
            element={<ProtectedRoute><OnboardingPage /></ProtectedRoute>}
          />

          {/* ── Protected + Layout ──────────────────────────────────── */}
          <Route
            path={ROUTES.DASHBOARD}
            element={<ProtectedPage><DashboardPage /></ProtectedPage>}
          />
          <Route
            path={ROUTES.EXPENSES}
            element={<ProtectedPage><ExpensesPage /></ProtectedPage>}
          />
          <Route
            path={ROUTES.INCOME}
            element={<ProtectedPage><IncomePage /></ProtectedPage>}
          />
          <Route
            path={ROUTES.ANALYTICS}
            element={<ProtectedPage><AnalyticsPage /></ProtectedPage>}
          />
          <Route
            path={ROUTES.PROFILE}
            element={<ProtectedPage><ProfilePage /></ProtectedPage>}
          />

          {/* ── Fallback ────────────────────────────────────────────── */}
          <Route path="*" element={<Navigate to={ROUTES.WELCOME} replace />} />

        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
