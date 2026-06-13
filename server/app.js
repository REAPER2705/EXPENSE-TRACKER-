const express         = require('express')
const cors            = require('cors')

const errorMiddleware = require('./middleware/errorMiddleware')

const app = express()

// ── Core middleware ────────────────────────────────────────────────────────────
app.use(cors())
app.use(express.json())

// ── Health check ───────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status:  'success',
    message: 'Expense Tracker API running',
  })
})

// ── API routes ────────────────────────────────────────────────────────────────
app.use('/api', require('./routes/authRoutes'))
app.use('/api', require('./routes/dashboardRoutes'))
app.use('/api', require('./routes/expenseRoutes'))
app.use('/api', require('./routes/incomeRoutes'))
app.use('/api', require('./routes/profileRoutes'))

// ── 404 handler ───────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    status:  'error',
    message: `Route ${req.originalUrl} not found`,
  })
})

// ── Global error handler (must be last) ───────────────────────────────────────
app.use(errorMiddleware)

module.exports = app
