const { v4: uuidv4 } = require('uuid')

/**
 * Generate a unique ID (UUID v4).
 * @returns {string}
 */
function generateId() {
  return uuidv4()
}

module.exports = generateId
