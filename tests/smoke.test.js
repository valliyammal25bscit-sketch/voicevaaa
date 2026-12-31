import test from 'node:test';
import assert from 'node:assert/strict';
import { createAppInfo } from '../src/index.js';

test('createAppInfo returns default voicevaaa configuration', () => {
  const info = createAppInfo();
  assert.equal(info.name, 'voicevaaa');
  assert.equal(info.wakeWord, 'hey voiceva');
  assert.equal(info.sampleRate, 16000);
});
