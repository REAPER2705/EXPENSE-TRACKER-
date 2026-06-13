const path = require('path')
const { readJSON } = require('../utils/fileStorage')

const EXPENSES_FILE = path.join(__dirname, '../data/expenses.json')
const INCOME_FILE   = path.join(__dirname, '../data/income.json')

// ── GET /api/dashboard ─────────────────────────────────────────────────────────
const getDashboard = (req, res, next) => {
  try {
    const userId = req.user.id

    // ── Read and filter to this user only ──────────────────────────────────
    const allExpenses = readJSON(EXPENSES_FILE)
    const allIncome   = readJSON(INCOME_FILE)

    const userExpenses = allExpenses.filter((e) => e.userId === userId)
    const userIncome   = allIncome.filter((i)   => i.userId === userId)

    // ── Totals ─────────────────────────────────────────────────────────────
    const totalIncome   = userIncome.reduce((sum, i) => sum + Number(i.amount), 0)
    const totalExpenses = userExpenses.reduce((sum, e) => sum + Number(e.amount), 0)
    const balance       = totalIncome - totalExpenses

    // ── Recent transactions: merge, tag type, sort, take latest 5 ─────────
    const taggedExpenses = userExpenses.map((e) => ({
      id:       e.id,
      type:     'expense',
      title:    e.title,
      amount:   e.amount,
      category: e.category,
      date:     e.date,
    }))

    const taggedIncome = userIncome.map((i) => ({
      id:     i.id,
      type:   'income',
      source: i.source,
      amount: i.amount,
      date:   i.date,
    }))

    const recentTransactions = [...taggedExpenses, ...taggedIncome]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5)

    res.status(200).json({
      status: 'success',
      data: {
        totalIncome,
        totalExpenses,
        balance,
        recentTransactions,
      },
    })
  } catch (err) {
    next(err)
  }
}

module.exports = { getDashboard }
