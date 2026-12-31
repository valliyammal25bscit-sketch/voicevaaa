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
  const profileUserEl = document.getElementById('profile-username');
  if (profileUserEl) profileUserEl.textContent = username;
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
  const identifier = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;

  if (!identifier) {
    setMessage('Please enter an email or username.', 'error');
    return;
  }

  const users = loadUsers();
  const key = identifier.toLowerCase();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);

  // Allow any email to log in directly when clicking Sign In
  if (isEmail) {
    const displayName = users[key]?.username || identifier;
    if (!users[key]) {
      users[key] = { username: displayName, password };
      saveUsers(users);
    }
    setMessage('Login successful! Navigating to dashboard...', 'success');
    loginForm.reset();
    navigateToDashboard(displayName);
    return;
  }

  const record = users[key];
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

const LESSONS_CONTENT = {
  'active-voice': {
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
  },
  'passive-voice': {
    title: 'Passive Voice Learning',
    definition:
      'Passive voice is a grammatical voice where the subject receives the action expressed by the verb rather than performing it.',
    easyExplanation:
      'Think of passive voice as "What happened to whom": the receiver comes first, and the doer is optional using "by".',
    structure: 'Object + Form of "to be" + Past Participle (V3) + (by + Subject)',
    rules: [
      'Move the object of the active sentence to the subject position.',
      'Use the matching tense of "to be" (is, are, was, were, will be).',
      'Change the main verb into its past participle (V3) form.'
    ],
    examples: [
      'The lesson is explained by the teacher.',
      'A clear report was written by Priya.',
      'The project will be completed tomorrow.'
    ]
  },
  'tense-wise': {
    title: 'Tense-Wise Learning (Present, Past & Future)',
    definition:
      'Active-to-passive voice transformations depend on the tense of the original verb while keeping the meaning unchanged.',
    easyExplanation:
      'Keep the same tense! Only change the helping verb ("to be") to match Present, Past, or Future, and always use V3.',
    structure: 'Present (is/are + V3) · Past (was/were + V3) · Future (will be + V3)',
    rules: [
      'Present Simple: She writes a letter → A letter is written by her.',
      'Present Continuous: They are painting the room → The room is being painted by them.',
      'Past Simple: The chef cooked a meal → A meal was cooked by the chef.',
      'Past Continuous: She was reading a novel → A novel was being read by her.',
      'Future Simple: We will launch the app → The app will be launched by us.'
    ],
    examples: [
      'Present Perfect: He has finished the task → The task has been finished by him.',
      'Past Perfect: The team had won the match → The match had been won by the team.',
      'Future Perfect: She will have completed it → It will have been completed by her.'
    ]
  }
};

document.querySelectorAll('[data-lesson]').forEach((tile) => {
  tile.addEventListener('click', () => {
    const lesson = LESSONS_CONTENT[tile.dataset.lesson];
    if (!lesson || !lessonDetail || !lessonDetailTitle || !lessonDetailBody) return;
    lessonDetailTitle.textContent = lesson.title;
    lessonDetailBody.innerHTML = `
      <p><strong>Definition:</strong> ${lesson.definition}</p>
      <p><strong>Easy Explanation:</strong> ${lesson.easyExplanation}</p>
      <p><strong>Structure:</strong> <code>${lesson.structure}</code></p>
      <p><strong>Rules:</strong></p>
      <ul>${lesson.rules.map((r) => `<li>${r}</li>`).join('')}</ul>
      <p><strong>Examples:</strong></p>
      <ul>${lesson.examples.map((e) => `<li>${e}</li>`).join('')}</ul>
    `;
    lessonDetail.classList.remove('hidden');
  });
});

lessonCloseBtn?.addEventListener('click', () => {
  lessonDetail?.classList.add('hidden');
});

const tfForm = document.getElementById('transformer-form');
const tfResult = document.getElementById('tf-result');
const TF_BE = { present: 'is', past: 'was', future: 'will be' };
const TF_V3 = {
  write: 'written',
  writes: 'written',
  wrote: 'written',
  explain: 'explained',
  explains: 'explained',
  explained: 'explained',
  cook: 'cooked',
  cooks: 'cooked',
  cooked: 'cooked',
  build: 'built',
  builds: 'built',
  built: 'built'
};

function renderTransformation() {
  if (!tfForm || !tfResult) return;
  const subject = document.getElementById('tf-subject').value.trim();
  const verb = document.getElementById('tf-verb').value.trim();
  const obj = document.getElementById('tf-object').value.trim();
  const tense = document.getElementById('tf-tense').value;
  if (!subject || !verb || !obj) return;

  const be = TF_BE[tense] || 'is';
  const v3 = TF_V3[verb.toLowerCase()] || (verb.endsWith('e') ? `${verb}d` : `${verb}ed`);
  const capObj = obj.charAt(0).toUpperCase() + obj.slice(1);
  const passive = `${capObj} ${be} ${v3} by ${subject.toLowerCase()}.`;

  tfResult.innerHTML = `
    <p><strong>Active:</strong> ${subject} ${verb} ${obj}.</p>
    <p><strong>Passive:</strong> ${passive}</p>
    <ol>
      <li>Move object <em>"${obj}"</em> to the front.</li>
      <li>Use <em>"${be}"</em> (${tense}) + past participle <em>"${v3}"</em>.</li>
      <li>Add agent <em>"by ${subject.toLowerCase()}"</em>.</li>
    </ol>
  `;
}

tfForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  renderTransformation();
});

renderTransformation();

const EXAMPLES_DATA = [
  {
    tense: 'present',
    type: 'declarative',
    active: 'The librarian arranges the books.',
    passive: 'The books are arranged by the librarian.'
  },
  {
    tense: 'present',
    type: 'negative',
    active: 'She does not ignore the feedback.',
    passive: 'The feedback is not ignored by her.'
  },
  {
    tense: 'past',
    type: 'interrogative',
    active: 'Did the students complete the quiz?',
    passive: 'Was the quiz completed by the students?'
  },
  {
    tense: 'past',
    type: 'declarative',
    active: 'Meera designed the poster.',
    passive: 'The poster was designed by Meera.'
  },
  {
    tense: 'future',
    type: 'declarative',
    active: 'The mentor will review your essay.',
    passive: 'Your essay will be reviewed by the mentor.'
  },
  {
    tense: 'present',
    type: 'imperative',
    active: 'Open the workbook.',
    passive: 'Let the workbook be opened.'
  }
];

const exTense = document.getElementById('ex-tense');
const exType = document.getElementById('ex-type');
const examplesList = document.getElementById('examples-list');

function renderExamplesLibrary() {
  if (!examplesList || !exTense || !exType) return;
  const tense = exTense.value;
  const type = exType.value;
  const items = EXAMPLES_DATA.filter(
    (item) => (tense === 'all' || item.tense === tense) && (type === 'all' || item.type === type)
  );
  examplesList.innerHTML = items.length
    ? items
        .map(
          (item) =>
            `<li><code>${item.tense} · ${item.type}</code> <strong>${item.active}</strong> → ${item.passive}</li>`
        )
        .join('')
    : '<li>No examples match this filter.</li>';
}

exTense?.addEventListener('change', renderExamplesLibrary);
exType?.addEventListener('change', renderExamplesLibrary);
renderExamplesLibrary();

const practiceForm = document.getElementById('practice-form');
const practiceFeedback = document.getElementById('practice-feedback');
const PRACTICE_KEY = {
  'prac-1': 'Dinner is prepared by the chef.',
  'prac-2': 'Maya sang the song.',
  'prac-3': 'The fence was painted by Alex.'
};

function normalizePractice(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/[.!?]+$/, '');
}

practiceForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!practiceFeedback) return;
  let score = 0;
  const lines = Object.entries(PRACTICE_KEY).map(([id, expected]) => {
    const val = document.getElementById(id)?.value || '';
    const ok = normalizePractice(val) === normalizePractice(expected);
    if (ok) score += 1;
    return `<li>${ok ? '✔' : '✖'} <strong>${id.toUpperCase()}:</strong> ${
      ok ? 'Correct!' : `Expected "${expected}"`
    }</li>`;
  });
  practiceFeedback.innerHTML = `<p><strong>Score: ${score}/${Object.keys(PRACTICE_KEY).length}</strong></p><ul>${lines.join('')}</ul>`;
});

const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    question: 'Which sentence is in the active voice?',
    options: [
      'The report was submitted by Riya.',
      'Riya submitted the report.',
      'The report is being submitted.',
      'The report had been submitted by Riya.'
    ],
    correctIndex: 1,
    explanation: 'In "Riya submitted the report", the subject (Riya) performs the action directly.'
  },
  {
    id: 'q2',
    question: 'Choose the passive form of: "They will announce the results."',
    options: [
      'The results are announced by them.',
      'The results were announced by them.',
      'The results will be announced by them.',
      'The results will announce by them.'
    ],
    correctIndex: 2,
    explanation: 'Simple future passive uses "will be + past participle (announced)".'
  },
  {
    id: 'q3',
    question: 'Choose the passive form of: "She is writing a poem."',
    options: [
      'A poem is written by her.',
      'A poem was being written by her.',
      'A poem is being written by her.',
      'A poem has been written by her.'
    ],
    correctIndex: 2,
    explanation: 'Present continuous passive uses "is/are + being + V3".'
  }
];

const quizForm = document.getElementById('quiz-form');
const quizResults = document.getElementById('quiz-results');

if (quizForm) {
  quizForm.innerHTML =
    QUIZ_QUESTIONS.map(
      (q, qIdx) => `
      <fieldset class="field" style="border: 1px solid var(--border); border-radius: 10px; padding: 0.85rem;">
        <legend><strong>${qIdx + 1}. ${q.question}</strong></legend>
        ${q.options
          .map(
            (opt, oIdx) => `
            <label style="display:flex; gap:0.5rem; align-items:center; margin-top:0.35rem; color:var(--text);">
              <input type="radio" name="${q.id}" value="${oIdx}" style="width:auto;" required />
              <span>${opt}</span>
            </label>`
          )
          .join('')}
      </fieldset>`
    ).join('') + '<button class="btn primary" type="submit">Submit Quiz</button>';

  quizForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!quizResults) return;
    let score = 0;
    const summary = QUIZ_QUESTIONS.map((q, idx) => {
      const chosen = quizForm.querySelector(`input[name="${q.id}"]:checked`)?.value;
      const ok = Number(chosen) === q.correctIndex;
      if (ok) score += 1;
      return `<li>${ok ? '✔' : '✖'} <strong>Q${idx + 1}:</strong> ${
        ok ? 'Correct!' : `Correct answer: "${q.options[q.correctIndex]}"`
      } — <em>${q.explanation}</em></li>`;
    });
    const total = QUIZ_QUESTIONS.length;
    const incorrect = total - score;
    const pct = Math.round((score / total) * 100);
    const rating =
      pct >= 80
        ? 'Excellent — Great mastery of active & passive voice!'
        : pct >= 50
          ? 'Good Progress — Review missed explanations to hit 100%.'
          : 'Needs Practice — Revisit the lessons and try again.';

    quizResults.innerHTML = `
      <div class="quiz-summary-grid">
        <div class="quiz-stat"><span>Score</span><strong>${score}/${total} (${pct}%)</strong></div>
        <div class="quiz-stat"><span>Correct Answers</span><strong>${score}</strong></div>
        <div class="quiz-stat"><span>Incorrect Answers</span><strong>${incorrect}</strong></div>
      </div>
      <p><strong>Performance Summary:</strong> ${rating}</p>
      <ul>${summary.join('')}</ul>
    `;
  });
}

const FILL_BLANKS_DATA = [
  {
    id: 'fb-1',
    prompt: 'The cake _____ baked by my grandmother yesterday.',
    answer: 'was',
    hint: 'Simple past singular auxiliary'
  },
  {
    id: 'fb-2',
    prompt: 'New books are _____ to the library every month.',
    answer: 'added',
    hint: 'Past participle (V3) of "add"'
  },
  {
    id: 'fb-3',
    prompt: 'The project will _____ completed by Friday.',
    answer: 'be',
    hint: 'Future passive auxiliary after "will"'
  }
];

const fillBlanksList = document.getElementById('fill-blanks-list');
if (fillBlanksList) {
  fillBlanksList.innerHTML = FILL_BLANKS_DATA.map(
    (item) => `
      <div class="field">
        <span>${item.prompt}</span>
        <div style="display:flex; gap:0.5rem; align-items:center;">
          <input id="input-${item.id}" type="text" placeholder="Type missing word..." />
          <button class="btn secondary" type="button" data-check-blank="${item.id}">Check</button>
        </div>
        <small id="feedback-${item.id}" class="message"></small>
      </div>`
  ).join('');

  fillBlanksList.querySelectorAll('[data-check-blank]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.checkBlank;
      const item = FILL_BLANKS_DATA.find((entry) => entry.id === id);
      const val = document.getElementById(`input-${id}`)?.value.trim().toLowerCase();
      const fb = document.getElementById(`feedback-${id}`);
      if (!item || !fb) return;
      const ok = val === item.answer.toLowerCase();
      fb.textContent = ok
        ? `✔ Correct! "${item.answer}" completes the sentence.`
        : `✖ Correct answer: "${item.answer}" (${item.hint}).`;
      fb.className = `message ${ok ? 'success' : 'error'}`;
    });
  });
}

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


const LEVELS_DATA = {
  beginner: {
    summary: 'Master simple present and simple past Subject-Verb-Object transformations.',
    lessons: [
      'Simple Present: Maya reads the book. → The book is read by Maya.',
      'Simple Past: Tom kicked the ball. → The ball was kicked by Tom.'
    ]
  },
  intermediate: {
    summary: 'Practice continuous and perfect tenses with auxiliary "being" and "been".',
    lessons: [
      'Continuous: They are building a bridge. → A bridge is being built by them.',
      'Perfect: She has solved the puzzle. → The puzzle has been solved by her.'
    ]
  },
  advanced: {
    summary: 'Handle modal verbs, interrogatives, imperatives, and agentless passives.',
    lessons: [
      'Imperative: Submit the form on time. → Let the form be submitted on time.',
      'Interrogative: Who wrote this novel? → By whom was this novel written?'
    ]
  }
};

const levelTabs = document.querySelectorAll('#level-tabs [data-level]');
const levelContent = document.getElementById('level-content');

function renderLevel(levelKey = 'beginner') {
  const data = LEVELS_DATA[levelKey];
  if (!data || !levelContent) return;
  levelContent.innerHTML = `<p>${data.summary}</p><ul>${data.lessons
    .map((l) => `<li>${l}</li>`)
    .join('')}</ul>`;
}

levelTabs.forEach((btn) => {
  btn.addEventListener('click', () => {
    levelTabs.forEach((b) => b.classList.toggle('active', b === btn));
    renderLevel(btn.dataset.level);
  });
});

renderLevel('beginner');


const STORAGE_KEY_PROGRESS = 'voicevaaa_progress';

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY_PROGRESS)) || {
      completedLessons: [],
      quizScores: []
    };
  } catch {
    return { completedLessons: [], quizScores: [] };
  }
}

function saveAndRenderProgress(progress) {
  localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(progress));
  const total = 10;
  const count = progress.completedLessons.length;
  const pct = Math.min(100, Math.round((count / total) * 100));
  const avg = progress.quizScores.length
    ? Math.round(progress.quizScores.reduce((a, b) => a + b, 0) / progress.quizScores.length)
    : 0;

  const pctEl = document.getElementById('progress-percent');
  const fillEl = document.querySelector('.progress-fill');
  const trackEl = document.querySelector('.progress-track');
  const subEl = document.querySelector('#dashboard-view .progress-card .subtitle');
  if (pctEl) pctEl.textContent = `${pct}%`;
  if (fillEl) fillEl.style.width = `${pct}%`;
  if (trackEl) trackEl.setAttribute('aria-valuenow', String(pct));
  if (subEl) {
    subEl.textContent = `${count} of ${total} lessons completed · ${avg}% avg quiz score`;
  }
  const profileStatsEl = document.getElementById('profile-stats');
  if (profileStatsEl) {
    profileStatsEl.textContent = `${count} lessons · ${progress.quizScores.length} quizzes · ${avg}% avg`;
  }
}

document.querySelectorAll('[data-lesson]').forEach((tile) => {
  tile.addEventListener('click', () => {
    const progress = loadProgress();
    const id = tile.dataset.lesson;
    if (id && !progress.completedLessons.includes(id)) {
      progress.completedLessons.push(id);
      saveAndRenderProgress(progress);
    }
  });
});

document.getElementById('quiz-form')?.addEventListener('submit', () => {
  const progress = loadProgress();
  const total = QUIZ_QUESTIONS.length;
  let score = 0;
  QUIZ_QUESTIONS.forEach((q) => {
    const chosen = document.querySelector(`#quiz-form input[name="${q.id}"]:checked`)?.value;
    if (Number(chosen) === q.correctIndex) score += 1;
  });
  progress.quizScores.push(Math.round((score / total) * 100));
  saveAndRenderProgress(progress);
});

saveAndRenderProgress(loadProgress());


const STORAGE_KEY_BOOKMARKS = 'voicevaaa_bookmarks';
const STORAGE_KEY_NOTES = 'voicevaaa_notes';

function loadJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function renderBookmarks() {
  const summaryEl = document.getElementById('bookmarks-summary');
  if (!summaryEl) return;
  const list = loadJson(STORAGE_KEY_BOOKMARKS, []);
  summaryEl.textContent = list.length
    ? `Bookmarked lessons: ${list.join(', ')}`
    : 'Bookmarked lessons: None yet';
}

function renderNotes() {
  const listEl = document.getElementById('notes-list');
  if (!listEl) return;
  const notes = loadJson(STORAGE_KEY_NOTES, []);
  listEl.innerHTML = notes.length
    ? notes
        .map(
          (n, idx) =>
            `<li><strong>${n.title}:</strong> ${n.content} <button class="btn secondary" type="button" data-del-note="${idx}" style="padding:0.2rem 0.5rem; margin-left:0.4rem;">Delete</button></li>`
        )
        .join('')
    : '<li>No personal grammar notes yet.</li>';

  listEl.querySelectorAll('[data-del-note]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const updated = loadJson(STORAGE_KEY_NOTES, []).filter(
        (_, idx) => idx !== Number(btn.dataset.delNote)
      );
      localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(updated));
      renderNotes();
    });
  });
}

document.getElementById('bookmark-current-btn')?.addEventListener('click', () => {
  const currentTitle =
    document.getElementById('lesson-detail-title')?.textContent?.trim() || 'Active Voice Learning';
  const list = loadJson(STORAGE_KEY_BOOKMARKS, []);
  const exists = list.includes(currentTitle);
  const next = exists ? list.filter((x) => x !== currentTitle) : [...list, currentTitle];
  localStorage.setItem(STORAGE_KEY_BOOKMARKS, JSON.stringify(next));
  renderBookmarks();
});

document.getElementById('note-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const titleInput = document.getElementById('note-title');
  const contentInput = document.getElementById('note-content');
  const content = contentInput?.value.trim();
  if (!content) return;
  const notes = loadJson(STORAGE_KEY_NOTES, []);
  notes.unshift({ title: titleInput?.value.trim() || 'Grammar Note', content });
  localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(notes));
  if (titleInput) titleInput.value = '';
  if (contentInput) contentInput.value = '';
  renderNotes();
});

renderBookmarks();
renderNotes();


const SEARCH_ITEMS = [
  { category: 'lesson', title: 'Active Voice Learning', text: 'Subject + Verb + Object — doer performs the action.' },
  { category: 'lesson', title: 'Passive Voice Learning', text: 'Object + to be + V3 — receiver comes first.' },
  { category: 'rule', title: 'Passive Auxiliary Rule', text: 'Use is/are (present), was/were (past), will be (future) + past participle (V3).' },
  { category: 'example', title: 'Present Declarative', text: 'The librarian arranges the books. → The books are arranged by the librarian.' },
  { category: 'example', title: 'Past Interrogative', text: 'Did the students complete the quiz? → Was the quiz completed by the students?' },
  { category: 'practice', title: 'Practice Exercise 1', text: 'Choose the passive voice form of: The chef prepares dinner.' },
  { category: 'practice', title: 'Practice Exercise 3', text: 'Transform to passive voice: Alex painted the fence.' }
];

const searchInput = document.getElementById('search-input');
const searchCategory = document.getElementById('search-category');
const searchResults = document.getElementById('search-results');

function renderSearchResults() {
  if (!searchResults || !searchInput || !searchCategory) return;
  const q = searchInput.value.trim().toLowerCase();
  const cat = searchCategory.value;
  if (!q) {
    searchResults.innerHTML = '';
    return;
  }
  const hits = SEARCH_ITEMS.filter(
    (item) =>
      (cat === 'all' || item.category === cat) &&
      (item.title.toLowerCase().includes(q) || item.text.toLowerCase().includes(q))
  );
  searchResults.innerHTML = hits.length
    ? hits.map((h) => `<li><code>${h.category}</code> <strong>${h.title}:</strong> ${h.text}</li>`).join('')
    : '<li>No matching lessons, rules, examples, or exercises found.</li>';
}

searchInput?.addEventListener('input', renderSearchResults);
searchCategory?.addEventListener('change', renderSearchResults);


const STORAGE_KEY_THEME = 'voicevaaa_theme';
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const profileTheme = document.getElementById('profile-theme');
const profileUsername = document.getElementById('profile-username');
const profileStats = document.getElementById('profile-stats');

function applyTheme(theme) {
  const isLight = theme === 'light';
  document.body.classList.toggle('light-theme', isLight);
  localStorage.setItem(STORAGE_KEY_THEME, isLight ? 'light' : 'dark');
  if (themeToggleBtn) {
    themeToggleBtn.textContent = isLight ? 'Switch to Dark Theme' : 'Switch to Light Theme';
  }
  if (profileTheme) {
    profileTheme.textContent = isLight ? 'Light' : 'Dark';
  }
}

function syncProfilePanel() {
  const session = loadJson(STORAGE_KEY_SESSION, null);
  const progress = loadProgress();
  if (profileUsername && session?.username) {
    profileUsername.textContent = session.username;
  }
  if (profileStats) {
    const avg = progress.quizScores.length
      ? Math.round(progress.quizScores.reduce((a, b) => a + b, 0) / progress.quizScores.length)
      : 0;
    profileStats.textContent = `${progress.completedLessons.length} lessons · ${progress.quizScores.length} quizzes · ${avg}% avg`;
  }
}

themeToggleBtn?.addEventListener('click', () => {
  const next = document.body.classList.contains('light-theme') ? 'dark' : 'light';
  applyTheme(next);
});

applyTheme(localStorage.getItem(STORAGE_KEY_THEME) || 'dark');
syncProfilePanel();


const SECTION_LINKS = {
  lessons: 'levels-section',
  practice: 'practice-section',
  quiz: 'quiz-section'
};

document.querySelectorAll('#dashboard-content .tile').forEach((tile) => {
  tile.style.cursor = 'pointer';
  tile.addEventListener('click', () => {
    const group = tile.dataset.group;
    const targetId = SECTION_LINKS[group];
    if (targetId) {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

window.addEventListener('hashchange', () => {
  const hash = window.location.hash;
  if (hash === '#/login') {
    navigateToLogin();
  } else if (hash === '#/dashboard' && localStorage.getItem(STORAGE_KEY_SESSION)) {
    const session = loadJson(STORAGE_KEY_SESSION, null);
    if (session?.username) navigateToDashboard(session.username);
  }
});
