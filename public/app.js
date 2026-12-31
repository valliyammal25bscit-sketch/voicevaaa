const STORAGE_KEY_USERS = 'voicevaaa_users';
const STORAGE_KEY_SESSION = 'voicevaaa_session';
const STORAGE_KEY_ONBOARDED = 'voicevaaa_onboarded';

const ONBOARDING_SLIDES = [
  {
    badge: 'Step 1 of 3',
    title: 'Interactive Voice Lessons',
    description:
      'Practice speaking and listening with guided modules designed to build clarity, fluency, and confidence.'
  },
  {
    badge: 'Step 2 of 3',
    title: 'Smart Command Practice Lab',
    description:
      'Experiment with natural voice triggers and receive instant responses in a distraction-free workspace.'
  },
  {
    badge: 'Step 3 of 3',
    title: 'Personalized Learning Hub',
    description:
      'Track your daily voice milestones, save favorite exercises, and pick up right where you left off.'
  }
];

const splashScreen = document.getElementById('splash-screen');
const appShell = document.getElementById('app-shell');
const onboardingView = document.getElementById('onboarding-view');
const onboardingBadge = document.getElementById('onboarding-badge');
const onboardingTitle = document.getElementById('onboarding-title');
const onboardingDesc = document.getElementById('onboarding-desc');
const onboardingDots = document.getElementById('onboarding-dots');
const onboardingPrev = document.getElementById('onboarding-prev');
const onboardingNext = document.getElementById('onboarding-next');
const onboardingSkip = document.getElementById('onboarding-skip');
const authView = document.getElementById('auth-view');
const dashboardView = document.getElementById('dashboard-view');
const tabLogin = document.getElementById('tab-login');
const tabSignup = document.getElementById('tab-signup');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const authMessage = document.getElementById('auth-message');
const dashboardUsername = document.getElementById('dashboard-username');
const logoutBtn = document.getElementById('logout-btn');

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY_USERS) || '{}');
  } catch {
    return {};
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
}

function setMessage(text, type = '') {
  authMessage.textContent = text;
  authMessage.className = `message ${type}`.trim();
}

function switchTab(mode) {
  const isLogin = mode === 'login';
  tabLogin.classList.toggle('active', isLogin);
  tabSignup.classList.toggle('active', !isLogin);
  tabLogin.setAttribute('aria-selected', String(isLogin));
  tabSignup.setAttribute('aria-selected', String(!isLogin));
  loginForm.classList.toggle('hidden', !isLogin);
  signupForm.classList.toggle('hidden', isLogin);
  setMessage('');
}

function navigateToDashboard(username) {
  localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify({ username }));
  dashboardUsername.textContent = username;
  authView.classList.add('hidden');
  dashboardView.classList.remove('hidden');
  document.title = 'Voicevaaa — Home Dashboard';
  window.location.hash = '#/dashboard';
}

function navigateToLogin() {
  localStorage.removeItem(STORAGE_KEY_SESSION);
  dashboardView.classList.add('hidden');
  authView.classList.remove('hidden');
  document.title = 'Voicevaaa — Sign In';
  window.location.hash = '#/login';
  switchTab('login');
}

tabLogin.addEventListener('click', () => switchTab('login'));
tabSignup.addEventListener('click', () => switchTab('signup'));

signupForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = document.getElementById('signup-username').value.trim();
  const password = document.getElementById('signup-password').value;
  const confirm = document.getElementById('signup-confirm').value;

  if (username.length < 3) {
    setMessage('Username must be at least 3 characters.', 'error');
    return;
  }
  if (password.length < 6) {
    setMessage('Password must be at least 6 characters.', 'error');
    return;
  }
  if (password !== confirm) {
    setMessage('Passwords do not match.', 'error');
    return;
  }

  const users = loadUsers();
  const key = username.toLowerCase();
  if (users[key]) {
    setMessage('Username is already registered.', 'error');
    return;
  }

  users[key] = { username, password };
  saveUsers(users);
  setMessage('Account created! Redirecting to dashboard...', 'success');
  signupForm.reset();
  navigateToDashboard(username);
});

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  const users = loadUsers();
  const record = users[username.toLowerCase()];

  if (!record || record.password !== password) {
    setMessage('Invalid username or password.', 'error');
    return;
  }

  setMessage('Login successful! Navigating to dashboard...', 'success');
  loginForm.reset();
  navigateToDashboard(record.username);
});

logoutBtn.addEventListener('click', navigateToLogin);

// Smooth section filtering in educational dashboard
const navPills = document.querySelectorAll('.nav-pill');
const dashboardTiles = document.querySelectorAll('#dashboard-content .tile');
const lessonDetail = document.getElementById('lesson-detail');
const lessonDetailTitle = document.getElementById('lesson-detail-title');
const lessonDetailBody = document.getElementById('lesson-detail-body');
const lessonCloseBtn = document.getElementById('lesson-close-btn');

const ACTIVE_VOICE_CONTENT = {
  title: 'Active Voice Learning',
  definition:
    'Active voice is a grammatical voice where the subject of the sentence performs the action expressed by the verb.',
  easyExplanation:
    'Think of active voice as "Who does what": the doer comes first, then the action, then the receiver.',
  structure: 'Subject + Verb + Object',
  rules: [
    'Put the doer of the action (subject) first.',
    'Use a clear action verb matching the subject.',
    'Place the receiver of the action (object) after the verb.'
  ],
  examples: [
    'The teacher explains the lesson.',
    'Priya wrote a clear report.',
    'The students will complete the project tomorrow.'
  ]
};

document.querySelector('[data-lesson="active-voice"]')?.addEventListener('click', () => {
  if (!lessonDetail || !lessonDetailTitle || !lessonDetailBody) return;
  lessonDetailTitle.textContent = ACTIVE_VOICE_CONTENT.title;
  lessonDetailBody.innerHTML = `
    <p><strong>Definition:</strong> ${ACTIVE_VOICE_CONTENT.definition}</p>
    <p><strong>Easy Explanation:</strong> ${ACTIVE_VOICE_CONTENT.easyExplanation}</p>
    <p><strong>Structure:</strong> <code>${ACTIVE_VOICE_CONTENT.structure}</code></p>
    <p><strong>Rules:</strong></p>
    <ul>${ACTIVE_VOICE_CONTENT.rules.map((r) => `<li>${r}</li>`).join('')}</ul>
    <p><strong>Examples:</strong></p>
    <ul>${ACTIVE_VOICE_CONTENT.examples.map((e) => `<li>${e}</li>`).join('')}</ul>
  `;
  lessonDetail.classList.remove('hidden');
});

lessonCloseBtn?.addEventListener('click', () => {
  lessonDetail?.classList.add('hidden');
});

navPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    const target = pill.dataset.section;
    navPills.forEach((btn) => btn.classList.toggle('active', btn === pill));
    dashboardTiles.forEach((tile) => {
      const show = target === 'all' || tile.dataset.group === target;
      tile.classList.toggle('hidden', !show);
    });
  });
});

let onboardingIndex = 0;

function renderOnboardingSlide() {
  if (!onboardingView) return;
  const slide = ONBOARDING_SLIDES[onboardingIndex];
  onboardingBadge.textContent = slide.badge;
  onboardingTitle.textContent = slide.title;
  onboardingDesc.textContent = slide.description;
  onboardingPrev.disabled = onboardingIndex === 0;
  onboardingNext.textContent =
    onboardingIndex === ONBOARDING_SLIDES.length - 1 ? 'Get Started' : 'Next';
  onboardingDots.innerHTML = ONBOARDING_SLIDES.map(
    (_, idx) => `<span class="onboarding-dot ${idx === onboardingIndex ? 'active' : ''}"></span>`
  ).join('');
}

function completeOnboarding() {
  localStorage.setItem(STORAGE_KEY_ONBOARDED, 'true');
  onboardingView?.classList.add('hidden');
  authView.classList.remove('hidden');
}

onboardingPrev?.addEventListener('click', () => {
  if (onboardingIndex > 0) {
    onboardingIndex -= 1;
    renderOnboardingSlide();
  }
});

onboardingNext?.addEventListener('click', () => {
  if (onboardingIndex < ONBOARDING_SLIDES.length - 1) {
    onboardingIndex += 1;
    renderOnboardingSlide();
  } else {
    completeOnboarding();
  }
});

onboardingSkip?.addEventListener('click', completeOnboarding);

// Restore active session or show onboarding on first visit
function finishSplash() {
  if (!splashScreen || !appShell) return;
  splashScreen.classList.add('fade-out');
  appShell.classList.remove('hidden');
  setTimeout(() => {
    splashScreen.classList.add('hidden');
  }, 420);
}

const existingSession = localStorage.getItem(STORAGE_KEY_SESSION);
if (existingSession) {
  try {
    const parsed = JSON.parse(existingSession);
    if (parsed?.username) {
      navigateToDashboard(parsed.username);
    }
  } catch {
    navigateToLogin();
  }
} else if (!localStorage.getItem(STORAGE_KEY_ONBOARDED)) {
  authView.classList.add('hidden');
  onboardingView?.classList.remove('hidden');
  renderOnboardingSlide();
}

setTimeout(finishSplash, 900);
