const path          = require('path')
const bcrypt        = require('bcryptjs')
const { readJSON, writeJSON } = require('../utils/fileStorage')
const generateId    = require('../utils/generateId')
const generateToken = require('../utils/generateToken')

const USERS_FILE = path.join(__dirname, '../data/users.json')

// ── Signup ─────────────────────────────────────────────────────────────────────
// POST /api/auth/signup
const signup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body

    // ── Validation ──────────────────────────────────────────────────────────
    if (!name || !email || !password) {
      const err = new Error('Name, email and password are required')
      err.statusCode = 400
      return next(err)
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      const err = new Error('Invalid email format')
      err.statusCode = 400
      return next(err)
    }

    if (password.length < 8) {
      const err = new Error('Password must be at least 8 characters')
      err.statusCode = 400
      return next(err)
    }

    // ── Unique email check ───────────────────────────────────────────────────
    const users = readJSON(USERS_FILE)
    const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
    if (exists) {
      const err = new Error('An account with this email already exists')
      err.statusCode = 409
      return next(err)
    }

    // ── Hash password ────────────────────────────────────────────────────────
    const hashedPassword = await bcrypt.hash(password, 10)

    // ── Create user ──────────────────────────────────────────────────────────
    const newUser = {
      id:                generateId(),
      name:              name.trim(),
      email:             email.toLowerCase().trim(),
      password:          hashedPassword,
      preferredCurrency: 'INR',
      monthlyIncome:     0,
      onboarded:         false,
      createdAt:         new Date().toISOString(),
    }

    users.push(newUser)
    writeJSON(USERS_FILE, users)

    // ── Generate token ───────────────────────────────────────────────────────
    const token = generateToken({ id: newUser.id, email: newUser.email })

    // Never send the password back
    const { password: _pw, ...userWithoutPassword } = newUser

    res.status(201).json({
      status:  'success',
      message: 'Account created successfully',
      token,
      user:    userWithoutPassword,
    })
  } catch (err) {
    next(err)
  }
}

// ── Login ──────────────────────────────────────────────────────────────────────
// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body

    // ── Validation ──────────────────────────────────────────────────────────
    if (!email || !password) {
      const err = new Error('Email and password are required')
      err.statusCode = 400
      return next(err)
    }

    // ── Find user ────────────────────────────────────────────────────────────
    const users = readJSON(USERS_FILE)
    const user  = users.find((u) => u.email.toLowerCase() === email.toLowerCase())

    if (!user) {
      const err = new Error('Invalid email or password')
      err.statusCode = 401
      return next(err)
    }

    // ── Verify password ──────────────────────────────────────────────────────
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      const err = new Error('Invalid email or password')
      err.statusCode = 401
      return next(err)
    }

    // ── Generate token ───────────────────────────────────────────────────────
    const token = generateToken({ id: user.id, email: user.email })

    const { password: _pw, ...userWithoutPassword } = user

    res.status(200).json({
      status:  'success',
      message: 'Login successful',
      token,
      user:    userWithoutPassword,
    })
  } catch (err) {
    next(err)
  }
}

// ── Logout ─────────────────────────────────────────────────────────────────────
// POST /api/auth/logout
// JWT is stateless — actual token removal happens on the client side.
// This endpoint exists so the frontend has a consistent API call to hook into.
const logout = (req, res) => {
  res.status(200).json({
    status:  'success',
    message: 'Logged out successfully',
  })
}

// ── Forgot Password ────────────────────────────────────────────────────────────
// POST /api/auth/forgot-password
const forgotPassword = async (req, res, next) => {
  try {
    const { email, newPassword } = req.body

    // ── Validation ──────────────────────────────────────────────────────────
    if (!email || !newPassword) {
      const err = new Error('Email and new password are required')
      err.statusCode = 400
      return next(err)
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      const err = new Error('Invalid email format')
      err.statusCode = 400
      return next(err)
    }

    if (newPassword.length < 8) {
      const err = new Error('New password must be at least 8 characters')
      err.statusCode = 400
      return next(err)
    }

    // ── Find user by email ───────────────────────────────────────────────────
    const users     = readJSON(USERS_FILE)
    const userIndex = users.findIndex(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    )

    if (userIndex === -1) {
      const err = new Error('No account found with this email address')
      err.statusCode = 404
      return next(err)
    }

    // ── Hash new password ────────────────────────────────────────────────────
    const hashedPassword = await bcrypt.hash(newPassword, 10)

    // ── Update user record ───────────────────────────────────────────────────
    users[userIndex].password  = hashedPassword
    users[userIndex].updatedAt = new Date().toISOString()

    writeJSON(USERS_FILE, users)

    res.status(200).json({
      status:  'success',
      message: 'Password reset successfully. You can now log in with your new password.',
    })
  } catch (err) {
    next(err)
  }
}

module.exports = { signup, login, logout, forgotPassword }
