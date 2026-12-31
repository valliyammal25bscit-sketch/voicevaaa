const STORAGE_KEY_USERS = 'voicevaaa_users';
const STORAGE_KEY_SESSION = 'voicevaaa_session';

const splashScreen = document.getElementById('splash-screen');
const appShell = document.getElementById('app-shell');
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

navPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    const target = pill.dataset.section;
    navPills.forEach((btn) => btn.classList.toggle('active', btn === pill));
    dashboardTiles.forEach((tile) => {
      const show = target === 'overview' || tile.dataset.group === target;
      tile.classList.toggle('hidden', !show);
    });
  });
});

// Restore active session on load after smooth splash transition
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
}

setTimeout(finishSplash, 900);
