export function renderSplashScreen({
  appName = 'Voicevaaa',
  tagline = 'Learn, Speak & Master with Voice'
} = {}) {
  return `
    <section id="splash-screen" class="splash-screen" aria-label="Loading ${appName}">
      <img class="splash-logo-img" src="assets/voicevaaa-logo.svg" alt="${appName} logo" width="76" height="76" />
      <h1 class="splash-title wordmark-gradient">${appName}</h1>
      <p class="splash-tagline">${tagline}</p>
      <div class="splash-loader" role="progressbar" aria-label="Loading application">
        <div class="splash-loader-bar"></div>
      </div>
    </section>
  `.trim();
}
