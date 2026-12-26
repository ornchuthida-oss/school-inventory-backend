const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_PASSWORD_BYTES = 72;

function validationError(message) {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
}

function validateEmail(email) {
  if (typeof email !== 'string') {
    throw validationError('A valid email is required');
  }
  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedEmail.length > 254 || !EMAIL_PATTERN.test(normalizedEmail)) {
    throw validationError('A valid email is required');
  }
  return normalizedEmail;
}

function validatePassword(password, isRegistration) {
  if (typeof password !== 'string') {
    throw validationError('A password is required');
  }
  const byteLength = Buffer.byteLength(password, 'utf8');
  if (
    (isRegistration && password.length < 8) ||
    byteLength > MAX_PASSWORD_BYTES ||
    password.length === 0
  ) {
    throw validationError(
      isRegistration
        ? 'Password must be at least 8 characters and no more than 72 UTF-8 bytes'
        : 'Invalid email or password'
    );
  }
  return password;
}

function validateRegistration(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw validationError('Request body must be an object');
  }
  if (typeof body.name !== 'string' || body.name.trim().length === 0 || body.name.trim().length > 100) {
    throw validationError('Name is required and must be no more than 100 characters');
  }
  return {
    name: body.name.trim(),
    email: validateEmail(body.email),
    password: validatePassword(body.password, true),
  };
}

function validateLogin(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw validationError('Request body must be an object');
  }
  return {
    email: validateEmail(body.email),
    password: validatePassword(body.password, false),
  };
}

module.exports = { validateRegistration, validateLogin };