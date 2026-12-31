import test from 'node:test';
import assert from 'node:assert/strict';
import { createDashboardPage } from '../src/pages/DashboardPage.js';

test('DashboardPage renders welcome message, all learning modules, and progress', () => {
  const page = createDashboardPage({ username: 'priya' });
  const html = page.render();

  assert.match(html, /Welcome, priya/);
  assert.match(html, /Active Voice Learning/);
  assert.match(html, /Passive Voice Learning/);
  assert.match(html, /Grammar Lessons/);
  assert.match(html, /Practice Exercises/);
  assert.match(html, /Quiz Section/);
  assert.match(html, /Learning Progress/);
  assert.match(html, /40% complete/);
});
