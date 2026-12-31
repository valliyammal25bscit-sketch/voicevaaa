import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

/**
 * Reliable key-value storage wrapper with JSON serialization and file-backed
 * persistence for Node.js environments (or browser localStorage when provided).
 */
export class PersistentStorage {
  constructor({ filePath = null, backingStore = null } = {}) {
    this.filePath = filePath;
    this.backingStore = backingStore;
    this.memory = new Map();
    if (this.filePath && existsSync(this.filePath)) {
      try {
        const parsed = JSON.parse(readFileSync(this.filePath, 'utf8'));
        Object.entries(parsed).forEach(([k, v]) => this.memory.set(k, v));
      } catch {
        this.memory.clear();
      }
    }
  }

  getItem(key, fallback = null) {
    try {
      if (this.backingStore) {
        const raw = this.backingStore.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      }
      return this.memory.has(key) ? this.memory.get(key) : fallback;
    } catch {
      return fallback;
    }
  }

  setItem(key, value) {
    if (this.backingStore) {
      this.backingStore.setItem(key, JSON.stringify(value));
      return;
    }
    this.memory.set(key, value);
    if (this.filePath) {
      mkdirSync(dirname(this.filePath), { recursive: true });
      const obj = Object.fromEntries(this.memory.entries());
      writeFileSync(this.filePath, JSON.stringify(obj, null, 2), 'utf8');
    }
  }

  removeItem(key) {
    if (this.backingStore) {
      this.backingStore.removeItem(key);
      return;
    }
    this.memory.delete(key);
    if (this.filePath) {
      const obj = Object.fromEntries(this.memory.entries());
      writeFileSync(this.filePath, JSON.stringify(obj, null, 2), 'utf8');
    }
  }
}

export class VoicevaaaDataStore {
  constructor(storage = new PersistentStorage()) {
    this.storage = storage;
  }

  saveBookmarks(bookmarks) {
    this.storage.setItem('voicevaaa_bookmarks', bookmarks);
  }

  loadBookmarks() {
    return this.storage.getItem('voicevaaa_bookmarks', []);
  }

  saveNotes(notes) {
    this.storage.setItem('voicevaaa_notes', notes);
  }

  loadNotes() {
    return this.storage.getItem('voicevaaa_notes', []);
  }

  saveProgress(progress) {
    this.storage.setItem('voicevaaa_progress', progress);
  }

  loadProgress() {
    return this.storage.getItem('voicevaaa_progress', {
      completedLessons: [],
      quizScores: []
    });
  }
}
