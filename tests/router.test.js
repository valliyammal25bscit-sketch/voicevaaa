import test from 'node:test';
import assert from 'node:assert/strict';
import { AppRouter, ROUTES } from '../src/core/router.js';

test('AppRouter enforces auth guard on protected routes and navigates when signed in', () => {
  let signedIn = false;
  const visited = [];
  const router = new AppRouter({
    isAuthenticated: () => signedIn,
    onNavigate: (r) => visited.push(r)
  });

  assert.equal(router.navigate('#/dashboard'), '#/login');
  assert.equal(router.navigate('#/onboarding'), '#/onboarding');

  signedIn = true;
  assert.equal(router.navigate('#/practice'), '#/practice');
  assert.equal(router.navigate('#/quiz'), '#/quiz');
  assert.equal(router.navigate('#/profile'), '#/profile');
  assert.ok(ROUTES.includes('#/notes'));
  assert.equal(visited.at(-1), '#/profile');
});
