export function renderVoiceCard({ title, description, status = 'idle' }) {
  return `<article class="tile" data-status="${status}"><h3>${title}</h3><p>${description}</p></article>`;
}
