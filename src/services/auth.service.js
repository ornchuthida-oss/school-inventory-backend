const bcrypt = require('bcryptjs');
const User = require('../models/user.model');
const generateToken = require('../utils/generate-token');

async function register({ name, email, password }) {
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, passwordHash, role: 'teacher' });
  return { user, token: generateToken(user.id) };
}

async function login({ email, password }) {
  const user = await User.findOne({ email }).select('+passwordHash');
  if (!user || !user.isActive || !(await bcrypt.compare(password, user.passwordHash))) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }
  return { user, token: generateToken(user.id) };
}

module.exports = { register, login };