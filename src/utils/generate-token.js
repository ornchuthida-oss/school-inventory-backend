const jwt = require('jsonwebtoken');
const config = require('../config/environment');

module.exports = function generateToken(userId) {
  return jwt.sign({}, config.jwtSecret, {
    subject: userId.toString(),
    issuer: 'school-inventory-api',
    expiresIn: config.jwtExpiresIn,
  });
};