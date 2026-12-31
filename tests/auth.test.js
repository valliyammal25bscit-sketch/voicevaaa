import test from 'node:test';
import assert from 'node:assert/strict';
import { AuthService } from '../src/core/auth.js';

test('AuthService registers, logs in, and logs out a user', () => {
  const auth = new AuthService();

  const registered = auth.register({
    username: 'alex',
    password: 'secret123',
    confirmPassword: 'secret123'
  });
  assert.equal(registered.username, 'alex');
  assert.equal(auth.getSession().username, 'alex');

  auth.logout();
  assert.equal(auth.getSession(), null);

  const loggedIn = auth.login({ username: 'alex', password: 'secret123' });
  assert.equal(loggedIn.username, 'alex');
  assert.equal(auth.getSession().username, 'alex');
});

test('AuthService rejects mismatched passwords and duplicate usernames', () => {
  const auth = new AuthService();

  assert.throws(
    () =>
      auth.register({
        username: 'alex',
        password: 'secret123',
        confirmPassword: 'different'
      }),
    /Passwords do not match/
  );

  auth.register({
    username: 'alex',
    password: 'secret123',
    confirmPassword: 'secret123'
  });

  assert.throws(
    () =>
      auth.register({
        username: 'Alex',
        password: 'secret123',
        confirmPassword: 'secret123'
      }),
    /already taken/
  );
});

test('AuthService rejects invalid login credentials', () => {
  const auth = new AuthService();
  auth.register({
    username: 'alex',
    password: 'secret123',
    confirmPassword: 'secret123'
  });
  auth.logout();

  assert.throws(
    () => auth.login({ username: 'alex', password: 'wrongpass' }),
    /Invalid username or password/
  );
});
