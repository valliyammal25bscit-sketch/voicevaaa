export const APP_INFO = {
  name: 'Voicevaaa',
  version: '1.0.0',
  description: 'Interactive Active & Passive Voice Learning Assistant',
  wakeWord: 'hey voiceva'
};

export function createProfilePage({
  username = 'Learner',
  theme = 'dark',
  stats = { completedLessons: 0, quizAttempts: 0, averageScore: 0 },
  appInfo = APP_INFO
} = {}) {
  return {
    id: 'profile-page',
    route: '#/profile',
    render() {
      return `
        <section class="profile-page" data-theme="${theme}" aria-label="Profile and Settings">
          <h2>Profile &amp; Settings</h2>
          <p><strong>Username:</strong> ${username}</p>
          <p><strong>Learning Statistics:</strong> ${stats.completedLessons} lessons completed · ${stats.quizAttempts} quiz attempts · ${stats.averageScore}% avg score</p>
          <p><strong>Theme:</strong> ${theme}</p>
          <p><strong>App Info:</strong> ${appInfo.name} v${appInfo.version} — ${appInfo.description}</p>
        </section>
      `.trim();
    }
  };
}
