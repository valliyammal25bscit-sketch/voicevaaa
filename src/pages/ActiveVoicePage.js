import { ACTIVE_VOICE_LESSON } from '../data/activeVoiceData.js';

export function createActiveVoicePage(lesson = ACTIVE_VOICE_LESSON) {
  return {
    id: 'active-voice-page',
    route: '#/lessons/active-voice',
    render() {
      const rulesHtml = lesson.rules.map((rule) => `<li>${rule}</li>`).join('');
      const examplesHtml = lesson.examples
        .map(
          (ex) =>
            `<li><strong>${ex.sentence}</strong> — Subject: <em>${ex.subject}</em>, Verb: <em>${ex.verb}</em>, Object: <em>${ex.object}</em></li>`
        )
        .join('');

      return `
        <section class="lesson-page" aria-label="${lesson.title}">
          <h2>${lesson.title}</h2>
          <p class="definition"><strong>Definition:</strong> ${lesson.definition}</p>
          <p class="easy-explanation"><strong>Easy Explanation:</strong> ${lesson.easyExplanation}</p>
          <p class="structure"><strong>Structure:</strong> <code>${lesson.structure}</code></p>
          <h3>Rules</h3>
          <ul>${rulesHtml}</ul>
          <h3>Examples</h3>
          <ul>${examplesHtml}</ul>
        </section>
      `.trim();
    }
  };
}
