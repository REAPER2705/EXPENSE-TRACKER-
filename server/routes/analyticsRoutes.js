const express          = require('express')
const authMiddleware   = require('../middleware/authMiddleware')
const { getAnalytics } = require('../controllers/analyticsController')

const router = express.Router()

// GET /api/analytics  — JWT protected
router.get('/analytics', authMiddleware, getAnalytics)

module.exports = router
