const express        = require('express')
const authMiddleware = require('../middleware/authMiddleware')
const {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} = require('../controllers/expenseController')

const router = express.Router()

// All expense routes are JWT protected

// GET  /api/expenses
router.get('/expenses', authMiddleware, getExpenses)

// POST /api/expenses
router.post('/expenses', authMiddleware, createExpense)

// PUT  /api/expenses/:id
router.put('/expenses/:id', authMiddleware, updateExpense)

// DELETE /api/expenses/:id
router.delete('/expenses/:id', authMiddleware, deleteExpense)

module.exports = router
