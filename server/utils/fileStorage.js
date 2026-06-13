const fs   = require('fs')
const path = require('path')

/**
 * Read and parse a JSON file.
 * Returns an empty array if the file is empty or doesn't exist.
 * @param {string} filePath - Absolute path to the JSON file
 * @returns {Array|Object}
 */
function readJSON(filePath) {
  try {
    const abs     = path.resolve(filePath)
    const content = fs.readFileSync(abs, 'utf-8').trim()
    return content ? JSON.parse(content) : []
  } catch (err) {
    // File missing or unreadable — return empty array
    return []
  }
}

/**
 * Serialize data and write it to a JSON file (pretty-printed).
 * Creates the file if it doesn't exist.
 * @param {string} filePath - Absolute path to the JSON file
 * @param {Array|Object} data
 */
function writeJSON(filePath, data) {
  const abs = path.resolve(filePath)
  fs.writeFileSync(abs, JSON.stringify(data, null, 2), 'utf-8')
}

module.exports = { readJSON, writeJSON }
