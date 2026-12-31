import test from 'node:test';
import assert from 'node:assert/strict';
import { ONBOARDING_SLIDES } from '../src/data/onboardingData.js';
import { createOnboardingPage } from '../src/pages/OnboardingPage.js';

test('ONBOARDING_SLIDES contains 3 learning feature slides', () => {
  assert.equal(ONBOARDING_SLIDES.length, 3);
  assert.equal(ONBOARDING_SLIDES[0].id, 'voice-lessons');
});

test('createOnboardingPage navigates forward and backward across slides', () => {
  const page = createOnboardingPage();
  assert.match(page.render(), /Interactive Voice Lessons/);

  page.next();
  assert.match(page.render(), /Smart Command Practice Lab/);

  page.prev();
  assert.match(page.render(), /Interactive Voice Lessons/);
});
