import test from 'node:test';
import assert from 'node:assert/strict';
import { createLoginPage } from '../src/pages/LoginPage.js';
import { createDashboardPage } from '../src/pages/DashboardPage.js';
import { VoiceService } from '../src/services/voiceService.js';

test('Modular pages render expected components', () => {
  const login = createLoginPage();
  assert.equal(login.route, '#/login');
  assert.match(login.render(), /Voicevaaa — Sign In/);

  const dashboard = createDashboardPage({ username: 'alex' });
  assert.equal(dashboard.route, '#/dashboard');
  assert.match(dashboard.render(), /alex/);
  assert.match(dashboard.render(), /Active Voice Learning/);
});

test('VoiceService matches commands from data layer', () => {
  const service = new VoiceService();
  const cmd = service.matchCommand('  Hello Voicevaaa  ');
  assert.equal(cmd.id, 'greet');
  assert.equal(service.matchCommand('unknown phrase'), null);
});
