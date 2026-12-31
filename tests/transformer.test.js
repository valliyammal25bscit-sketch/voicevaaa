import test from 'node:test';
import assert from 'node:assert/strict';
import { SentenceTransformer } from '../src/services/transformerService.js';

test('SentenceTransformer converts active components to passive across tenses', () => {
  const transformer = new SentenceTransformer();

  const present = transformer.transform({
    subject: 'The teacher',
    verb: 'explains',
    object: 'the lesson',
    tense: 'present'
  });
  assert.equal(present.activeSentence, 'The teacher explains the lesson.');
  assert.equal(present.passiveSentence, 'The lesson is explained by the teacher.');
  assert.equal(present.steps.length, 3);

  const past = transformer.transform({
    subject: 'Priya',
    verb: 'wrote',
    object: 'the reports',
    tense: 'past',
    pluralObject: true
  });
  assert.equal(past.passiveSentence, 'The reports were written by priya.');
});

test('SentenceTransformer throws when required fields are missing', () => {
  const transformer = new SentenceTransformer();
  assert.throws(() => transformer.transform({ subject: 'Alex', verb: '', object: 'book' }), /required/);
});
