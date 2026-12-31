import { EXAMPLES_LIBRARY } from '../data/examplesLibraryData.js';

export function filterExamples({ tense = 'all', sentenceType = 'all' } = {}, items = EXAMPLES_LIBRARY) {
  return items.filter((item) => {
    const matchTense = tense === 'all' || item.tense === tense;
    const matchType = sentenceType === 'all' || item.sentenceType === sentenceType;
    return matchTense && matchType;
  });
}

export function createExamplesLibraryPage(items = EXAMPLES_LIBRARY) {
  return {
    id: 'examples-library-page',
    route: '#/examples',
    render(filters = {}) {
      const filtered = filterExamples(filters, items);
      const listHtml = filtered
        .map(
          (ex) =>
            `<li><span>[${ex.tense} · ${ex.sentenceType}]</span> <strong>${ex.active}</strong> → <em>${ex.passive}</em></li>`
        )
        .join('');
      return `<section class="examples-page" aria-label="Examples Library"><h2>Examples Library</h2><ul>${listHtml}</ul></section>`;
    }
  };
}
