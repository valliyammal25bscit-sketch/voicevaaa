import test from 'node:test';
import assert from 'node:assert/strict';
import { PASSIVE_VOICE_LESSON } from '../src/data/passiveVoiceData.js';
import { createPassiveVoicePage } from '../src/pages/PassiveVoicePage.js';

test('PASSIVE_VOICE_LESSON includes definition, structure, rules, and examples', () => {
  assert.ok(PASSIVE_VOICE_LESSON.definition.length > 0);
  assert.ok(PASSIVE_VOICE_LESSON.easyExplanation.length > 0);
  assert.match(PASSIVE_VOICE_LESSON.structure, /Past Participle/);
  assert.ok(PASSIVE_VOICE_LESSON.rules.length >= 3);
  assert.ok(PASSIVE_VOICE_LESSON.examples.length >= 3);
});

test('createPassiveVoicePage renders full passive voice lesson content', () => {
  const page = createPassiveVoicePage();
  const html = page.render();
  assert.match(html, /Passive Voice Learning/);
  assert.match(html, /The lesson is explained by the teacher\./);
});
