import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderSplashScreen } from '../src/components/SplashScreen.js';
import { createOnboardingPage } from '../src/pages/OnboardingPage.js';
import { createLoginPage } from '../src/pages/LoginPage.js';
import { createDashboardPage } from '../src/pages/DashboardPage.js';
import { createActiveVoicePage } from '../src/pages/ActiveVoicePage.js';
import { createPassiveVoicePage } from '../src/pages/PassiveVoicePage.js';
import { createTenseLessonsPage } from '../src/pages/TenseLessonsPage.js';
import { createExamplesLibraryPage } from '../src/pages/ExamplesLibraryPage.js';
import { createDifficultyLevelsPage } from '../src/pages/DifficultyLevelsPage.js';
import { createProfilePage } from '../src/pages/ProfilePage.js';
import { AppRouter } from '../src/core/router.js';
import { QuizService } from '../src/services/quizService.js';
import { PersistentStorage, VoicevaaaDataStore } from '../src/services/storageService.js';

test('All application screens render valid HTML without throwing', () => {
  const screens = [
    renderSplashScreen(),
    createOnboardingPage().render(),
    createLoginPage().render(),
    createDashboardPage({ username: 'tester' }).render(),
    createActiveVoicePage().render(),
    createPassiveVoicePage().render(),
    createTenseLessonsPage().render(),
    createExamplesLibraryPage().render(),
    createDifficultyLevelsPage().render('intermediate'),
    createProfilePage({ username: 'tester' }).render()
  ];

  screens.forEach((html) => {
    assert.equal(typeof html, 'string');
    assert.ok(html.length > 20);
  });
});

test('QuizService handles unanswered questions gracefully', () => {
  const quiz = new QuizService();
  const result = quiz.gradeQuiz({});
  assert.equal(result.score, 0);
  assert.equal(result.incorrectCount, result.total);
  assert.equal(result.performance.rating, 'Needs Practice');
});

test('Navigation, storage, and responsive UI assets are properly configured', () => {
  const router = new AppRouter({ isAuthenticated: () => true });
  assert.equal(router.navigate('#/quiz'), '#/quiz');
  assert.equal(router.getCurrentRoute(), '#/quiz');

  const store = new VoicevaaaDataStore(new PersistentStorage());
  store.saveBookmarks(['passive-voice']);
  assert.deepEqual(store.loadBookmarks(), ['passive-voice']);

  const css = readFileSync(new URL('../public/styles.css', import.meta.url), 'utf8');
  assert.match(css, /@media\s*\(max-width:\s*560px\)/);

  const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
  assert.match(html, /viewport/);
  assert.match(html, /id="dashboard-view"/);
});
