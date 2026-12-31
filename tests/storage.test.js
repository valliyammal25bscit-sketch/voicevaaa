import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { rmSync } from 'node:fs';
import { PersistentStorage, VoicevaaaDataStore } from '../src/services/storageService.js';

test('VoicevaaaDataStore persists bookmarks, notes, and progress across app restarts', () => {
  const filePath = join(tmpdir(), `voicevaaa-storage-${Date.now()}.json`);
  try {
    const firstRun = new VoicevaaaDataStore(new PersistentStorage({ filePath }));
    firstRun.saveBookmarks(['Active Voice Learning']);
    firstRun.saveNotes([{ title: 'Rule', content: 'Always use V3 in passive voice.' }]);
    firstRun.saveProgress({ completedLessons: ['active-voice'], quizScores: [100] });

    // Simulate app restart with a fresh instance reading the same file
    const secondRun = new VoicevaaaDataStore(new PersistentStorage({ filePath }));
    assert.deepEqual(secondRun.loadBookmarks(), ['Active Voice Learning']);
    assert.equal(secondRun.loadNotes().length, 1);
    assert.equal(secondRun.loadNotes()[0].title, 'Rule');
    assert.deepEqual(secondRun.loadProgress(), {
      completedLessons: ['active-voice'],
      quizScores: [100]
    });
  } finally {
    rmSync(filePath, { force: true });
  }
});
