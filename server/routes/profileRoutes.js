const express           = require('express')
const authMiddleware    = require('../middleware/authMiddleware')
const {
  getProfile,
  updateProfile,
  changePassword,
} = require('../controllers/profileController')

const router = express.Router()

// All profile routes are JWT protected
// GET  /api/profile
router.get('/profile', authMiddleware, getProfile)

// PUT  /api/profile
router.put('/profile', authMiddleware, updateProfile)

// PUT  /api/profile/change-password
router.put('/profile/change-password', authMiddleware, changePassword)

module.exports = router
