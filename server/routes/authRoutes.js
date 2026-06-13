const express                                        = require('express')
const { signup, login, logout, forgotPassword }      = require('../controllers/authController')

const router = express.Router()

// POST /api/auth/signup
router.post('/auth/signup', signup)

// POST /api/auth/login
router.post('/auth/login', login)

// POST /api/auth/logout
router.post('/auth/logout', logout)

// POST /api/auth/forgot-password
router.post('/auth/forgot-password', forgotPassword)

module.exports = router
