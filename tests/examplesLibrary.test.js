import test from 'node:test';
import assert from 'node:assert/strict';
import { EXAMPLES_LIBRARY } from '../src/data/examplesLibraryData.js';
import { filterExamples, createExamplesLibraryPage } from '../src/pages/ExamplesLibraryPage.js';

test('filterExamples filters by tense and sentence type', () => {
  assert.ok(EXAMPLES_LIBRARY.length >= 6);
  const pastInterrogative = filterExamples({ tense: 'past', sentenceType: 'interrogative' });
  assert.equal(pastInterrogative.length, 1);
  assert.match(pastInterrogative[0].passive, /Was the quiz completed/);
});

test('createExamplesLibraryPage renders organized examples', () => {
  const page = createExamplesLibraryPage();
  const html = page.render({ tense: 'future' });
  assert.match(html, /Examples Library/);
  assert.match(html, /Your essay will be reviewed by the mentor\./);
});
