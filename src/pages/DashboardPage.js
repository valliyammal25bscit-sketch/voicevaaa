import { renderNavbar } from '../components/Navbar.js';
import { renderVoiceCard } from '../components/VoiceCard.js';
import { DASHBOARD_MODULES, DEFAULT_PROGRESS } from '../data/dashboardData.js';

export function createDashboardPage({
  username = 'Learner',
  progress = DEFAULT_PROGRESS,
  modules = DASHBOARD_MODULES
} = {}) {
  const percent = Math.round((progress.completedLessons / progress.totalLessons) * 100);

  return {
    id: 'dashboard-page',
    route: '#/dashboard',
    render() {
      const header = renderNavbar({ title: 'Voicevaaa Home Dashboard', username });
      const welcome = `<div class="welcome-banner"><h2>Welcome, ${username}</h2><p>Continue your Active &amp; Passive Voice learning journey.</p></div>`;
      const progressCard = `<section class="progress-panel"><h3>Learning Progress</h3><p>${percent}% complete (${progress.completedLessons}/${progress.totalLessons} lessons)</p></section>`;
      const cards = modules
        .map((mod) =>
          renderVoiceCard({
            title: mod.title,
            description: mod.description,
            status: mod.group
          })
        )
        .join('');

      return `${header}<section class="dashboard-page">${welcome}${progressCard}<div class="dashboard-grid">${cards}</div></section>`;
    }
  };
}
