export function renderSplashScreen({
  appName = 'Voicevaaa',
  tagline = 'Learn, Speak & Master with Voice'
} = {}) {
  return `
    <section id="splash-screen" class="splash-screen" aria-label="Loading ${appName}">
      <div class="splash-logo" aria-hidden="true">V</div>
      <h1 class="splash-title">${appName}</h1>
      <p class="splash-tagline">${tagline}</p>
      <div class="splash-loader" role="progressbar" aria-label="Loading application">
        <div class="splash-loader-bar"></div>
      </div>
    </section>
  `.trim();
}
