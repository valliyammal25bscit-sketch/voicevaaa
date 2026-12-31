import { renderNavbar } from '../components/Navbar.js';
import { renderVoiceCard } from '../components/VoiceCard.js';

export function createDashboardPage({ username, wakeWord = 'hey voiceva' }) {
  return {
    id: 'dashboard-page',
    route: '#/dashboard',
    render() {
      const header = renderNavbar({ title: 'Voicevaaa Dashboard', username });
      const card = renderVoiceCard({
        title: 'Voice Status',
        description: `Listening for "${wakeWord}"`,
        status: 'ready'
      });
      return `${header}<section class="dashboard-page">${card}</section>`;
    }
  };
}
