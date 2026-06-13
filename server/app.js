const express         = require('express')
const cors            = require('cors')

const errorMiddleware = require('./middleware/errorMiddleware')

const app = express()

// ── CORS — allow dev origin and production CLIENT_URL ────────────────────────
const allowedOrigins = [
  'http://localhost:5173',          // Vite dev server
  'http://localhost:4173',          // Vite preview
  process.env.CLIENT_URL,           // Production frontend URL
].filter(Boolean)                   // drop undefined if CLIENT_URL not set

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. curl, Postman, server-to-server)
      if (!origin) return callback(null, true)
      if (allowedOrigins.includes(origin)) return callback(null, true)
      callback(new Error(`CORS: origin '${origin}' is not allowed`))
    },
    credentials: true,
  })
)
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
app.use('/api', require('./routes/analyticsRoutes'))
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
