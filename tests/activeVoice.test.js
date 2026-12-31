import test from 'node:test';
import assert from 'node:assert/strict';
import { ACTIVE_VOICE_LESSON } from '../src/data/activeVoiceData.js';
import { createActiveVoicePage } from '../src/pages/ActiveVoicePage.js';

test('ACTIVE_VOICE_LESSON includes definition, structure, rules, and examples', () => {
  assert.ok(ACTIVE_VOICE_LESSON.definition.length > 0);
  assert.ok(ACTIVE_VOICE_LESSON.easyExplanation.length > 0);
  assert.equal(ACTIVE_VOICE_LESSON.structure, 'Subject + Verb + Object');
  assert.ok(ACTIVE_VOICE_LESSON.rules.length >= 3);
  assert.ok(ACTIVE_VOICE_LESSON.examples.length >= 3);
});

test('createActiveVoicePage renders full active voice lesson content', () => {
  const page = createActiveVoicePage();
  const html = page.render();
  assert.match(html, /Active Voice Learning/);
  assert.match(html, /Subject \+ Verb \+ Object/);
  assert.match(html, /The teacher explains the lesson\./);
});
