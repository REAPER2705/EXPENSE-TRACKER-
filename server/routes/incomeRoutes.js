const express        = require('express')
const authMiddleware = require('../middleware/authMiddleware')
const {
  getIncome,
  createIncome,
  updateIncome,
  deleteIncome,
} = require('../controllers/incomeController')

const router = express.Router()

// All income routes are JWT protected

// GET    /api/income
router.get('/income', authMiddleware, getIncome)

// POST   /api/income
router.post('/income', authMiddleware, createIncome)

// PUT    /api/income/:id
router.put('/income/:id', authMiddleware, updateIncome)

// DELETE /api/income/:id
router.delete('/income/:id', authMiddleware, deleteIncome)

module.exports = router
