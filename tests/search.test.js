import test from 'node:test';
import assert from 'node:assert/strict';
import { SearchService } from '../src/services/searchService.js';

test('SearchService finds lessons, rules, examples, grammar, and practice exercises', () => {
  const service = new SearchService();

  const lessonHits = service.search('Subject + Verb + Object', 'lesson');
  assert.ok(lessonHits.length >= 1);

  const ruleHits = service.search('past participle', 'rule');
  assert.ok(ruleHits.length >= 1);

  const exampleHits = service.search('librarian', 'example');
  assert.equal(exampleHits.length, 1);

  const practiceHits = service.search('chef', 'practice');
  assert.equal(practiceHits.length, 1);

  const grammarHits = service.search('Continuous', 'grammar');
  assert.ok(grammarHits.length >= 2);
});
