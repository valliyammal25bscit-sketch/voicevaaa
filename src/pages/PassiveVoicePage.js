import { PASSIVE_VOICE_LESSON } from '../data/passiveVoiceData.js';

export function createPassiveVoicePage(lesson = PASSIVE_VOICE_LESSON) {
  return {
    id: 'passive-voice-page',
    route: '#/lessons/passive-voice',
    render() {
      const rulesHtml = lesson.rules.map((rule) => `<li>${rule}</li>`).join('');
      const examplesHtml = lesson.examples
        .map(
          (ex) =>
            `<li><strong>${ex.sentence}</strong> — Receiver: <em>${ex.receiver}</em>, Verb: <em>${ex.verbPhrase}</em>, Agent: <em>${ex.agent}</em></li>`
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
