const config = {
  PORT:             process.env.PORT            || 5000,
  JWT_SECRET:       process.env.JWT_SECRET      || 'expense_tracker_secret_key_change_in_production',
  TOKEN_EXPIRES_IN: process.env.TOKEN_EXPIRES_IN || '7d',
}

module.exports = config
