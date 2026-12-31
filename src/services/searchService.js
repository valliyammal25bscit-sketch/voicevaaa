import { ACTIVE_VOICE_LESSON } from '../data/activeVoiceData.js';
import { PASSIVE_VOICE_LESSON } from '../data/passiveVoiceData.js';
import { EXAMPLES_LIBRARY } from '../data/examplesLibraryData.js';
import { PRACTICE_EXERCISES } from '../data/practiceData.js';
import { TENSE_TRANSFORMATIONS } from '../data/tenseTransformationsData.js';

export function buildSearchIndex() {
  const entries = [];

  for (const lesson of [ACTIVE_VOICE_LESSON, PASSIVE_VOICE_LESSON]) {
    entries.push({
      category: 'lesson',
      title: lesson.title,
      text: `${lesson.definition} ${lesson.structure} ${lesson.rules.join(' ')}`
    });
    lesson.rules.forEach((rule, idx) => {
      entries.push({
        category: 'rule',
        title: `${lesson.title} — Rule ${idx + 1}`,
        text: rule
      });
    });
  }

  Object.entries(TENSE_TRANSFORMATIONS).forEach(([tenseGroup, items]) => {
    items.forEach((item) => {
      entries.push({
        category: 'grammar',
        title: `${item.tense} (${tenseGroup})`,
        text: `${item.activeExample} → ${item.passiveExample} (${item.passiveFormula})`
      });
    });
  });

  EXAMPLES_LIBRARY.forEach((ex) => {
    entries.push({
      category: 'example',
      title: `${ex.tense} · ${ex.sentenceType}`,
      text: `${ex.active} → ${ex.passive}`
    });
  });

  PRACTICE_EXERCISES.forEach((prac) => {
    entries.push({
      category: 'practice',
      title: `Practice (${prac.type})`,
      text: prac.prompt
    });
  });

  return entries;
}

export class SearchService {
  constructor(index = buildSearchIndex()) {
    this.index = index;
  }

  search(query, category = 'all') {
    const clean = String(query || '').trim().toLowerCase();
    return this.index.filter((item) => {
      const matchCat = category === 'all' || item.category === category;
      if (!matchCat) return false;
      if (!clean) return true;
      return (
        item.title.toLowerCase().includes(clean) ||
        item.text.toLowerCase().includes(clean)
      );
    });
  }
}
