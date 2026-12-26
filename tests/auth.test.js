const test = require('node:test');
const assert = require('node:assert/strict');
const { validateLogin, validateRegistration } = require('../src/validators/auth.validator');

test('registration normalizes email and trims the display name', () => {
  assert.deepEqual(
    validateRegistration({
      name: '  Sam Teacher ',
      email: ' SAM@SCHOOL.EDU ',
      password: 'secure-password',
      role: 'admin',
    }),
    {
      name: 'Sam Teacher',
      email: 'sam@school.edu',
      password: 'secure-password',
    }
  );
});

test('registration rejects short and overlong passwords', () => {
  assert.throws(
    () => validateRegistration({ name: 'Sam', email: 'sam@school.edu', password: 'short' }),
    { statusCode: 400 }
  );
  assert.throws(
    () =>
      validateRegistration({
        name: 'Sam',
        email: 'sam@school.edu',
        password: '😀'.repeat(19),
      }),
    { statusCode: 400 }
  );
});

test('login rejects malformed emails and missing passwords', () => {
  assert.throws(() => validateLogin({ email: 'not-an-email', password: 'anything' }), {
    statusCode: 400,
  });
  assert.throws(() => validateLogin({ email: 'sam@school.edu' }), { statusCode: 400 });
});