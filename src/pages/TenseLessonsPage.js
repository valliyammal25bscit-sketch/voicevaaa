import { TENSE_TRANSFORMATIONS } from '../data/tenseTransformationsData.js';

export function createTenseLessonsPage(data = TENSE_TRANSFORMATIONS) {
  return {
    id: 'tense-lessons-page',
    route: '#/lessons/tenses',
    render(group = 'all') {
      const keys = group === 'all' ? ['present', 'past', 'future'] : [group];
      const sections = keys
        .filter((k) => data[k])
        .map((k) => {
          const items = data[k]
            .map(
              (item) =>
                `<li><strong>${item.tense}:</strong> <em>${item.activeExample}</em> → <em>${item.passiveExample}</em> (<code>${item.passiveFormula}</code>)</li>`
            )
            .join('');
          return `<div class="tense-group"><h3>${k.toUpperCase()} TENSE</h3><ul>${items}</ul></div>`;
        })
        .join('');

      return `<section class="lesson-page" aria-label="Tense-Wise Transformations"><h2>Tense-Wise Learning</h2>${sections}</section>`;
    }
  };
}
