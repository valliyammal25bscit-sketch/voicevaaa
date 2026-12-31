import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderSplashScreen } from '../src/components/SplashScreen.js';
import { renderNavbar } from '../src/components/Navbar.js';

test('Colourful Voicevaaa SVG logo contains vibrant gradient and voice/education motif', () => {
  const svg = readFileSync(new URL('../public/assets/voicevaaa-logo.svg', import.meta.url), 'utf8');
  assert.match(svg, /linearGradient/);
  assert.match(svg, /#4f46e5/);
  assert.match(svg, /#ec4899/);
  assert.match(svg, /#f59e0b/);
});

test('Splash screen and Navbar render the Voicevaaa logo and gradient wordmark', () => {
  assert.match(renderSplashScreen(), /voicevaaa-logo\.svg/);
  assert.match(renderSplashScreen(), /wordmark-gradient/);
  assert.match(renderNavbar({ username: 'alex' }), /voicevaaa-logo\.svg/);
});
