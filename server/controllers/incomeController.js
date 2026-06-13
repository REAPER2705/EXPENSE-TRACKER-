const path       = require('path')
const { readJSON, writeJSON } = require('../utils/fileStorage')
const generateId = require('../utils/generateId')

const INCOME_FILE = path.join(__dirname, '../data/income.json')

const VALID_SOURCES = ['salary', 'freelancing', 'allowance', 'other']

// ── GET /api/income ────────────────────────────────────────────────────────────
// Returns only the authenticated user's income records, sorted newest first.
const getIncome = (req, res, next) => {
  try {
    const income     = readJSON(INCOME_FILE)
    const userIncome = income
      .filter((i) => i.userId === req.user.id)
      .sort((a, b) => new Date(b.date) - new Date(a.date))

    res.status(200).json({
      status: 'success',
      count:  userIncome.length,
      income: userIncome,
    })
  } catch (err) {
    next(err)
  }
}

// ── POST /api/income ───────────────────────────────────────────────────────────
const createIncome = (req, res, next) => {
  try {
    const { source, amount, date } = req.body

    // ── Required field validation ────────────────────────────────────────────
    if (!source || amount === undefined || !date) {
      const err = new Error('source, amount and date are all required')
      err.statusCode = 400
      return next(err)
    }

    if (!VALID_SOURCES.includes(source.toLowerCase())) {
      const err = new Error(
        `Invalid source. Must be one of: ${VALID_SOURCES.join(', ')}`
      )
      err.statusCode = 400
      return next(err)
    }

    const parsedAmount = Number(amount)
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      const err = new Error('Amount must be a positive number')
      err.statusCode = 400
      return next(err)
    }

    if (isNaN(Date.parse(date))) {
      const err = new Error('Invalid date format. Use YYYY-MM-DD')
      err.statusCode = 400
      return next(err)
    }

    // ── Create record ────────────────────────────────────────────────────────
    const newIncome = {
      id:        generateId(),
      userId:    req.user.id,
      source:    source.toLowerCase(),
      amount:    parsedAmount,
      date,
      createdAt: new Date().toISOString(),
    }

    const income = readJSON(INCOME_FILE)
    income.push(newIncome)
    writeJSON(INCOME_FILE, income)

    res.status(201).json({
      status:  'success',
      message: 'Income record created successfully',
      income:  newIncome,
    })
  } catch (err) {
    next(err)
  }
}

// ── PUT /api/income/:id ────────────────────────────────────────────────────────
const updateIncome = (req, res, next) => {
  try {
    const { id }               = req.params
    const { source, amount, date } = req.body

    // At least one field required
    if (source === undefined && amount === undefined && date === undefined) {
      const err = new Error('Provide at least one field to update: source, amount, date')
      err.statusCode = 400
      return next(err)
    }

    const income      = readJSON(INCOME_FILE)
    const incomeIndex = income.findIndex((i) => i.id === id)

    // Not found
    if (incomeIndex === -1) {
      const err = new Error('Income record not found')
      err.statusCode = 404
      return next(err)
    }

    // Ownership check
    if (income[incomeIndex].userId !== req.user.id) {
      const err = new Error('You are not authorised to update this income record')
      err.statusCode = 403
      return next(err)
    }

    // Field-level validation
    if (source !== undefined) {
      if (!VALID_SOURCES.includes(source.toLowerCase())) {
        const err = new Error(
          `Invalid source. Must be one of: ${VALID_SOURCES.join(', ')}`
        )
        err.statusCode = 400
        return next(err)
      }
      income[incomeIndex].source = source.toLowerCase()
    }

    if (amount !== undefined) {
      const parsedAmount = Number(amount)
      if (isNaN(parsedAmount) || parsedAmount <= 0) {
        const err = new Error('Amount must be a positive number')
        err.statusCode = 400
        return next(err)
      }
      income[incomeIndex].amount = parsedAmount
    }

    if (date !== undefined) {
      if (isNaN(Date.parse(date))) {
        const err = new Error('Invalid date format. Use YYYY-MM-DD')
        err.statusCode = 400
        return next(err)
      }
      income[incomeIndex].date = date
    }

    income[incomeIndex].updatedAt = new Date().toISOString()

    writeJSON(INCOME_FILE, income)

    res.status(200).json({
      status:  'success',
      message: 'Income record updated successfully',
      income:  income[incomeIndex],
    })
  } catch (err) {
    next(err)
  }
}

// ── DELETE /api/income/:id ─────────────────────────────────────────────────────
const deleteIncome = (req, res, next) => {
  try {
    const { id } = req.params

    const income      = readJSON(INCOME_FILE)
    const incomeIndex = income.findIndex((i) => i.id === id)

    // Not found
    if (incomeIndex === -1) {
      const err = new Error('Income record not found')
      err.statusCode = 404
      return next(err)
    }

    // Ownership check
    if (income[incomeIndex].userId !== req.user.id) {
      const err = new Error('You are not authorised to delete this income record')
      err.statusCode = 403
      return next(err)
    }

    income.splice(incomeIndex, 1)
    writeJSON(INCOME_FILE, income)

    res.status(200).json({
      status:  'success',
      message: 'Income record deleted successfully',
    })
  } catch (err) {
    next(err)
  }
}

module.exports = { getIncome, createIncome, updateIncome, deleteIncome }
