export class BookmarksAndNotesService {
  constructor({ bookmarks = [], notes = [] } = {}) {
    this.bookmarks = new Set(bookmarks);
    this.notes = [...notes];
  }

  toggleBookmark(lessonId) {
    if (!lessonId) throw new Error('Lesson ID is required.');
    if (this.bookmarks.has(lessonId)) {
      this.bookmarks.delete(lessonId);
      return false;
    }
    this.bookmarks.add(lessonId);
    return true;
  }

  getBookmarks() {
    return [...this.bookmarks];
  }

  addNote({ title, content }) {
    const cleanTitle = String(title || '').trim() || 'Grammar Note';
    const cleanContent = String(content || '').trim();
    if (!cleanContent) {
      throw new Error('Note content cannot be empty.');
    }
    const note = {
      id: `note-${this.notes.length + 1}-${Date.now()}`,
      title: cleanTitle,
      content: cleanContent,
      createdAt: new Date().toISOString()
    };
    this.notes.unshift(note);
    return note;
  }

  removeNote(noteId) {
    this.notes = this.notes.filter((n) => n.id !== noteId);
    return this.notes;
  }

  getNotes() {
    return [...this.notes];
  }
}
