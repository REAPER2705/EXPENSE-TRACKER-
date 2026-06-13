/**
 * Server configuration.
 * All values are read from environment variables.
 * The server will refuse to start if required variables are missing.
 */

// Fail fast — do not silently fall back to insecure defaults
if (!process.env.JWT_SECRET) {
  console.error('[FATAL] JWT_SECRET environment variable is not set.')
  console.error('        Create a server/.env file with JWT_SECRET=<your-secret>')
  process.exit(1)
}

const config = {
  PORT:             process.env.PORT            || 5000,
  JWT_SECRET:       process.env.JWT_SECRET,
  TOKEN_EXPIRES_IN: process.env.TOKEN_EXPIRES_IN || '7d',
}

module.exports = config
