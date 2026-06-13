const jwt    = require('jsonwebtoken')
const config = require('../config/config')

/**
 * Sign and return a JWT for the given user payload.
 * @param {{ id: string, email: string }} payload
 * @returns {string} Signed JWT
 */
function generateToken(payload) {
  return jwt.sign(payload, config.JWT_SECRET, {
    expiresIn: config.TOKEN_EXPIRES_IN,
  })
}

module.exports = generateToken
