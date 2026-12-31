export function renderNavbar({ title = 'Voicevaaa', username = null } = {}) {
  const userSection = username
    ? `<span class="nav-user">${username}</span><button id="logout-btn" class="btn secondary">Logout</button>`
    : '';
  return `<header class="navbar"><strong>${title}</strong><div class="nav-actions">${userSection}</div></header>`;
}
