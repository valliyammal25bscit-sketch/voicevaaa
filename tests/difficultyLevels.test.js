import test from 'node:test';
import assert from 'node:assert/strict';
import { DIFFICULTY_LEVELS } from '../src/data/difficultyLevelsData.js';
import { getLessonsByLevel, createDifficultyLevelsPage } from '../src/pages/DifficultyLevelsPage.js';

test('DIFFICULTY_LEVELS provides beginner, intermediate, and advanced lessons', () => {
  assert.ok(DIFFICULTY_LEVELS.beginner.lessons.length >= 2);
  assert.ok(DIFFICULTY_LEVELS.intermediate.lessons.length >= 2);
  assert.ok(DIFFICULTY_LEVELS.advanced.lessons.length >= 2);
});

test('createDifficultyLevelsPage renders lessons for selected difficulty level', () => {
  const page = createDifficultyLevelsPage();
  assert.match(page.render('beginner'), /Beginner Lessons/);
  assert.match(page.render('intermediate'), /Continuous Tenses in Passive/);
  assert.match(page.render('advanced'), /By whom was this novel written\?/);
  assert.equal(getLessonsByLevel('unknown').label, 'Beginner');
});
