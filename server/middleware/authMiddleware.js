const jwt    = require('jsonwebtoken')
const path   = require('path')
const config = require('../config/config')
const { readJSON } = require('../utils/fileStorage')

const USERS_FILE = path.join(__dirname, '../data/users.json')

/**
 * JWT Authentication Middleware
 *
 * 1. Reads token from:  Authorization: Bearer <token>
 * 2. Verifies signature and expiry using JWT_SECRET
 * 3. Confirms the user still exists in users.json
 * 4. Attaches { id, email, name, currency, onboarded } to req.user
 * 5. Passes specific error responses for every failure case
 */
async function authMiddleware(req, res, next) {
  try {
    // ── Step 1: Extract token ──────────────────────────────────────────────
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      const err = new Error('Access denied. No token provided.')
      err.statusCode = 401
      return next(err)
    }

    const token = authHeader.split(' ')[1]

    if (!token || token.trim() === '') {
      const err = new Error('Access denied. Token is empty.')
      err.statusCode = 401
      return next(err)
    }

    // ── Step 2: Verify token ───────────────────────────────────────────────
    let decoded
    try {
      decoded = jwt.verify(token, config.JWT_SECRET)
    } catch (jwtErr) {
      if (jwtErr.name === 'TokenExpiredError') {
        const err = new Error('Session expired. Please log in again.')
        err.statusCode = 401
        return next(err)
      }
      if (jwtErr.name === 'JsonWebTokenError') {
        const err = new Error('Invalid token. Please log in again.')
        err.statusCode = 401
        return next(err)
      }
      // Any other JWT error
      const err = new Error('Token verification failed.')
      err.statusCode = 401
      return next(err)
    }

    // ── Step 3: Confirm user still exists ─────────────────────────────────
    const users = readJSON(USERS_FILE)
    const user  = users.find((u) => u.id === decoded.id)

    if (!user) {
      const err = new Error('User no longer exists.')
      err.statusCode = 401
      return next(err)
    }

    // ── Step 4: Attach user to request (no password) ───────────────────────
    req.user = {
      id:                user.id,
      email:             user.email,
      name:              user.name,
      preferredCurrency: user.preferredCurrency,
      onboarded:         user.onboarded,
      monthlyIncome:     user.monthlyIncome,
    }

    // ── Step 5: Continue ───────────────────────────────────────────────────
    next()
  } catch (err) {
    next(err)
  }
}

module.exports = authMiddleware
