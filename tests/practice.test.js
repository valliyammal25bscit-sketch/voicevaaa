import test from 'node:test';
import assert from 'node:assert/strict';
import { PracticeService } from '../src/services/practiceService.js';

test('PracticeService checks selected and transformed answers', () => {
  const service = new PracticeService();

  const okSelect = service.checkAnswer('prac-1', 'Dinner is prepared by the chef.');
  assert.equal(okSelect.correct, true);

  const okTransform = service.checkAnswer('prac-3', 'the fence was painted by alex');
  assert.equal(okTransform.correct, true);

  const bad = service.checkAnswer('prac-2', 'Maya sings the song.');
  assert.equal(bad.correct, false);

  const summary = service.evaluateAll({
    'prac-1': 'Dinner is prepared by the chef.',
    'prac-2': 'Maya sang the song.',
    'prac-3': 'The fence was painted by Alex.'
  });
  assert.equal(summary.score, 3);
  assert.equal(summary.total, 3);
});
