import test from 'node:test';
import assert from 'node:assert/strict';
import { BookmarksAndNotesService } from '../src/services/notesService.js';

test('BookmarksAndNotesService toggles bookmarks and manages personal notes', () => {
  const service = new BookmarksAndNotesService();

  assert.equal(service.toggleBookmark('active-voice'), true);
  assert.deepEqual(service.getBookmarks(), ['active-voice']);
  assert.equal(service.toggleBookmark('active-voice'), false);
  assert.deepEqual(service.getBookmarks(), []);

  const note = service.addNote({
    title: 'Passive Auxiliary',
    content: 'Use "being" for continuous tenses and "been" for perfect tenses.'
  });
  assert.equal(service.getNotes().length, 1);
  assert.equal(note.title, 'Passive Auxiliary');

  service.removeNote(note.id);
  assert.equal(service.getNotes().length, 0);
});
