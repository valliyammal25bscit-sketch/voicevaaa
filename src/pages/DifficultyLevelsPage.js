import { DIFFICULTY_LEVELS } from '../data/difficultyLevelsData.js';

export function getLessonsByLevel(level = 'beginner', data = DIFFICULTY_LEVELS) {
  return data[level] || data.beginner;
}

export function createDifficultyLevelsPage(data = DIFFICULTY_LEVELS) {
  return {
    id: 'difficulty-levels-page',
    route: '#/levels',
    render(level = 'beginner') {
      const group = getLessonsByLevel(level, data);
      const items = group.lessons
        .map((lesson) => `<li><strong>${lesson.title}:</strong> ${lesson.example}</li>`)
        .join('');
      return `<section class="levels-page" data-level="${group.label.toLowerCase()}"><h2>${group.label} Lessons</h2><p>${group.summary}</p><ul>${items}</ul></section>`;
    }
  };
}
