import test from 'node:test';
import assert from 'node:assert/strict';
import { TENSE_TRANSFORMATIONS } from '../src/data/tenseTransformationsData.js';
import { createTenseLessonsPage } from '../src/pages/TenseLessonsPage.js';

test('TENSE_TRANSFORMATIONS covers present, past, and future tenses', () => {
  assert.ok(TENSE_TRANSFORMATIONS.present.length >= 3);
  assert.ok(TENSE_TRANSFORMATIONS.past.length >= 3);
  assert.ok(TENSE_TRANSFORMATIONS.future.length >= 2);
});

test('createTenseLessonsPage renders present, past, and future examples', () => {
  const page = createTenseLessonsPage();
  const html = page.render('all');
  assert.match(html, /PRESENT TENSE/);
  assert.match(html, /PAST TENSE/);
  assert.match(html, /FUTURE TENSE/);
  assert.match(html, /A letter is written by her\./);
  assert.match(html, /A delicious meal was cooked by the chef\./);
  assert.match(html, /The app will be launched by us tomorrow\./);
});
