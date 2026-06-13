/**
 * Global error handling middleware.
 * Must be registered LAST in app.js (after all routes).
 */
function errorMiddleware(err, req, res, next) {
  console.error(`[ERROR] ${req.method} ${req.originalUrl} →`, err.message)

  const statusCode = err.statusCode || 500

  res.status(statusCode).json({
    status:  'error',
    message: err.message || 'Internal Server Error',
  })
}

module.exports = errorMiddleware
