export function renderNavbar({ title = 'Voicevaaa', username = null } = {}) {
  const userSection = username
    ? `<span class="nav-user">${username}</span><button id="logout-btn" class="btn secondary">Logout</button>`
    : '';
  return `<header class="navbar"><div class="brand-inline"><img src="assets/voicevaaa-logo.svg" alt="Voicevaaa" width="32" height="32" /><strong class="wordmark-gradient">${title}</strong></div><div class="nav-actions">${userSection}</div></header>`;
}
