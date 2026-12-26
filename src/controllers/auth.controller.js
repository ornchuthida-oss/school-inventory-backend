const authService = require('../services/auth.service');
const { publicUser } = require('../utils/response');
const { validateRegistration, validateLogin } = require('../validators/auth.validator');

async function register(req, res, next) {
  try {
    const input = validateRegistration(req.body);
    const result = await authService.register(input);
    res.status(201).json({
      success: true,
      data: { user: publicUser(result.user), token: result.token },
    });
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const input = validateLogin(req.body);
    const result = await authService.login(input);
    res.status(200).json({
      success: true,
      data: { user: publicUser(result.user), token: result.token },
    });
  } catch (error) {
    next(error);
  }
}

function me(req, res) {
  res.status(200).json({ success: true, data: { user: publicUser(req.user) } });
}

module.exports = { register, login, me };