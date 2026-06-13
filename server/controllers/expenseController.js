const path       = require('path')
const { readJSON, writeJSON } = require('../utils/fileStorage')
const generateId = require('../utils/generateId')

const EXPENSES_FILE = path.join(__dirname, '../data/expenses.json')

const VALID_CATEGORIES = ['food', 'travel', 'shopping', 'bills', 'entertainment']

// ── GET /api/expenses ──────────────────────────────────────────────────────────
// Returns only the authenticated user's expenses, sorted newest first.
const getExpenses = (req, res, next) => {
  try {
    const expenses = readJSON(EXPENSES_FILE)
    const userExpenses = expenses
      .filter((e) => e.userId === req.user.id)
      .sort((a, b) => new Date(b.date) - new Date(a.date))

    res.status(200).json({
      status:   'success',
      count:    userExpenses.length,
      expenses: userExpenses,
    })
  } catch (err) {
    next(err)
  }
}

// ── POST /api/expenses ─────────────────────────────────────────────────────────
const createExpense = (req, res, next) => {
  try {
    const { title, amount, category, date } = req.body

    // ── Required field validation ────────────────────────────────────────────
    if (!title || amount === undefined || !category || !date) {
      const err = new Error('title, amount, category and date are all required')
      err.statusCode = 400
      return next(err)
    }

    if (typeof title !== 'string' || title.trim().length === 0) {
      const err = new Error('Title cannot be empty')
      err.statusCode = 400
      return next(err)
    }

    const parsedAmount = Number(amount)
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      const err = new Error('Amount must be a positive number')
      err.statusCode = 400
      return next(err)
    }

    if (!VALID_CATEGORIES.includes(category.toLowerCase())) {
      const err = new Error(
        `Invalid category. Must be one of: ${VALID_CATEGORIES.join(', ')}`
      )
      err.statusCode = 400
      return next(err)
    }

    // Basic ISO date check
    if (isNaN(Date.parse(date))) {
      const err = new Error('Invalid date format. Use YYYY-MM-DD')
      err.statusCode = 400
      return next(err)
    }

    // ── Create record ────────────────────────────────────────────────────────
    const newExpense = {
      id:        generateId(),
      userId:    req.user.id,
      title:     title.trim(),
      amount:    parsedAmount,
      category:  category.toLowerCase(),
      date,
      createdAt: new Date().toISOString(),
    }

    const expenses = readJSON(EXPENSES_FILE)
    expenses.push(newExpense)
    writeJSON(EXPENSES_FILE, expenses)

    res.status(201).json({
      status:  'success',
      message: 'Expense created successfully',
      expense: newExpense,
    })
  } catch (err) {
    next(err)
  }
}

// ── PUT /api/expenses/:id ──────────────────────────────────────────────────────
const updateExpense = (req, res, next) => {
  try {
    const { id }                            = req.params
    const { title, amount, category, date } = req.body

    // At least one field required
    if (title === undefined && amount === undefined && category === undefined && date === undefined) {
      const err = new Error('Provide at least one field to update: title, amount, category, date')
      err.statusCode = 400
      return next(err)
    }

    const expenses    = readJSON(EXPENSES_FILE)
    const expenseIndex = expenses.findIndex((e) => e.id === id)

    // Not found
    if (expenseIndex === -1) {
      const err = new Error('Expense not found')
      err.statusCode = 404
      return next(err)
    }

    // Ownership check
    if (expenses[expenseIndex].userId !== req.user.id) {
      const err = new Error('You are not authorised to update this expense')
      err.statusCode = 403
      return next(err)
    }

    // Field-level validation
    if (title !== undefined) {
      if (typeof title !== 'string' || title.trim().length === 0) {
        const err = new Error('Title cannot be empty')
        err.statusCode = 400
        return next(err)
      }
      expenses[expenseIndex].title = title.trim()
    }

    if (amount !== undefined) {
      const parsedAmount = Number(amount)
      if (isNaN(parsedAmount) || parsedAmount <= 0) {
        const err = new Error('Amount must be a positive number')
        err.statusCode = 400
        return next(err)
      }
      expenses[expenseIndex].amount = parsedAmount
    }

    if (category !== undefined) {
      if (!VALID_CATEGORIES.includes(category.toLowerCase())) {
        const err = new Error(
          `Invalid category. Must be one of: ${VALID_CATEGORIES.join(', ')}`
        )
        err.statusCode = 400
        return next(err)
      }
      expenses[expenseIndex].category = category.toLowerCase()
    }

    if (date !== undefined) {
      if (isNaN(Date.parse(date))) {
        const err = new Error('Invalid date format. Use YYYY-MM-DD')
        err.statusCode = 400
        return next(err)
      }
      expenses[expenseIndex].date = date
    }

    expenses[expenseIndex].updatedAt = new Date().toISOString()

    writeJSON(EXPENSES_FILE, expenses)

    res.status(200).json({
      status:  'success',
      message: 'Expense updated successfully',
      expense: expenses[expenseIndex],
    })
  } catch (err) {
    next(err)
  }
}

// ── DELETE /api/expenses/:id ───────────────────────────────────────────────────
const deleteExpense = (req, res, next) => {
  try {
    const { id } = req.params

    const expenses     = readJSON(EXPENSES_FILE)
    const expenseIndex = expenses.findIndex((e) => e.id === id)

    // Not found
    if (expenseIndex === -1) {
      const err = new Error('Expense not found')
      err.statusCode = 404
      return next(err)
    }

    // Ownership check
    if (expenses[expenseIndex].userId !== req.user.id) {
      const err = new Error('You are not authorised to delete this expense')
      err.statusCode = 403
      return next(err)
    }

    expenses.splice(expenseIndex, 1)
    writeJSON(EXPENSES_FILE, expenses)

    res.status(200).json({
      status:  'success',
      message: 'Expense deleted successfully',
    })
  } catch (err) {
    next(err)
  }
}

module.exports = { getExpenses, createExpense, updateExpense, deleteExpense }
