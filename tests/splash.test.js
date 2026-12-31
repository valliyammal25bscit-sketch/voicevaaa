import test from 'node:test';
import assert from 'node:assert/strict';
import { renderSplashScreen } from '../src/components/SplashScreen.js';

test('renderSplashScreen renders branded logo, tagline, and loader', () => {
  const html = renderSplashScreen();
  assert.match(html, /Voicevaaa/);
  assert.match(html, /Learn, Speak & Master with Voice/);
  assert.match(html, /splash-loader/);
});
