const path    = require('path')
const bcrypt  = require('bcryptjs')
const { readJSON, writeJSON } = require('../utils/fileStorage')

const USERS_FILE = path.join(__dirname, '../data/users.json')

// ── Helper: strip password before sending ─────────────────────────────────────
function sanitize(user) {
  const { password, ...safe } = user
  return safe
}

// ── GET /api/profile ──────────────────────────────────────────────────────────
const getProfile = (req, res, next) => {
  try {
    const users = readJSON(USERS_FILE)
    const user  = users.find((u) => u.id === req.user.id)

    if (!user) {
      const err = new Error('User not found')
      err.statusCode = 404
      return next(err)
    }

    res.status(200).json({
      status: 'success',
      user:   sanitize(user),
    })
  } catch (err) {
    next(err)
  }
}

// ── PUT /api/profile ──────────────────────────────────────────────────────────
// Updatable fields: name, monthlyIncome, preferredCurrency
const updateProfile = (req, res, next) => {
  try {
    const { name, monthlyIncome, preferredCurrency } = req.body

    // At least one field required
    if (name === undefined && monthlyIncome === undefined && preferredCurrency === undefined) {
      const err = new Error('Provide at least one field to update: name, monthlyIncome, preferredCurrency')
      err.statusCode = 400
      return next(err)
    }

    // Field-level validation
    if (name !== undefined) {
      if (typeof name !== 'string' || name.trim().length === 0) {
        const err = new Error('Name cannot be empty')
        err.statusCode = 400
        return next(err)
      }
    }

    if (monthlyIncome !== undefined) {
      if (isNaN(Number(monthlyIncome)) || Number(monthlyIncome) < 0) {
        const err = new Error('Monthly income must be a non-negative number')
        err.statusCode = 400
        return next(err)
      }
    }

    if (preferredCurrency !== undefined) {
      const allowed = ['INR', 'USD', 'EUR', 'GBP']
      if (!allowed.includes(preferredCurrency)) {
        const err = new Error(`Currency must be one of: ${allowed.join(', ')}`)
        err.statusCode = 400
        return next(err)
      }
    }

    // Find and update
    const users     = readJSON(USERS_FILE)
    const userIndex = users.findIndex((u) => u.id === req.user.id)

    if (userIndex === -1) {
      const err = new Error('User not found')
      err.statusCode = 404
      return next(err)
    }

    if (name              !== undefined) users[userIndex].name              = name.trim()
    if (monthlyIncome     !== undefined) users[userIndex].monthlyIncome     = Number(monthlyIncome)
    if (preferredCurrency !== undefined) users[userIndex].preferredCurrency = preferredCurrency

    users[userIndex].updatedAt = new Date().toISOString()

    writeJSON(USERS_FILE, users)

    res.status(200).json({
      status:  'success',
      message: 'Profile updated successfully',
      user:    sanitize(users[userIndex]),
    })
  } catch (err) {
    next(err)
  }
}

// ── PUT /api/profile/change-password ─────────────────────────────────────────
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body

    // Validation
    if (!currentPassword || !newPassword) {
      const err = new Error('Current password and new password are required')
      err.statusCode = 400
      return next(err)
    }

    if (newPassword.length < 8) {
      const err = new Error('New password must be at least 8 characters')
      err.statusCode = 400
      return next(err)
    }

    if (currentPassword === newPassword) {
      const err = new Error('New password must be different from current password')
      err.statusCode = 400
      return next(err)
    }

    // Find user
    const users     = readJSON(USERS_FILE)
    const userIndex = users.findIndex((u) => u.id === req.user.id)

    if (userIndex === -1) {
      const err = new Error('User not found')
      err.statusCode = 404
      return next(err)
    }

    // Verify current password
    const isMatch = await bcrypt.compare(currentPassword, users[userIndex].password)
    if (!isMatch) {
      const err = new Error('Current password is incorrect')
      err.statusCode = 401
      return next(err)
    }

    // Hash and save new password
    users[userIndex].password  = await bcrypt.hash(newPassword, 10)
    users[userIndex].updatedAt = new Date().toISOString()

    writeJSON(USERS_FILE, users)

    res.status(200).json({
      status:  'success',
      message: 'Password changed successfully',
    })
  } catch (err) {
    next(err)
  }
}

module.exports = { getProfile, updateProfile, changePassword }
