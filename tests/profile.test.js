import test from 'node:test';
import assert from 'node:assert/strict';
import { createProfilePage, APP_INFO } from '../src/pages/ProfilePage.js';

test('createProfilePage renders user profile, learning stats, theme, and app info', () => {
  const page = createProfilePage({
    username: 'riya',
    theme: 'light',
    stats: { completedLessons: 5, quizAttempts: 3, averageScore: 90 }
  });
  const html = page.render();

  assert.match(html, /riya/);
  assert.match(html, /5 lessons completed/);
  assert.match(html, /3 quiz attempts/);
  assert.match(html, /90% avg score/);
  assert.match(html, /Theme:<\/strong> light/);
  assert.match(html, new RegExp(APP_INFO.version));
});
