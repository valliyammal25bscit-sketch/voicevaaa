import test from 'node:test';
import assert from 'node:assert/strict';
import { FillBlanksService } from '../src/services/fillBlanksService.js';

test('FillBlanksService provides instant feedback and correct answers', () => {
  const service = new FillBlanksService();

  const ok = service.checkBlank('fb-1', ' Was ');
  assert.equal(ok.correct, true);
  assert.match(ok.feedback, /Correct!/);

  const wrong = service.checkBlank('fb-2', 'adding');
  assert.equal(wrong.correct, false);
  assert.equal(wrong.expected, 'added');
  assert.match(wrong.feedback, /Correct answer: "added"/);
});
