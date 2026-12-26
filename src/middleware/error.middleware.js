module.exports = function errorHandler(error, _req, res, _next) {
  if (res.headersSent) {
    return;
  }

  if (error.code === 11000) {
    return res.status(409).json({ success: false, error: 'An account with this email already exists' });
  }
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ success: false, error: 'Invalid request data' });
  }

  const statusCode = Number.isInteger(error.statusCode) ? error.statusCode : 500;
  const message = statusCode < 500 ? error.message : 'Internal server error';
  if (statusCode >= 500) {
    console.error(error);
  }
  return res.status(statusCode).json({ success: false, error: message });
};