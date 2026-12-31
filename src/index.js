import { defaultConfig } from '../config/default.js';

export function createAppInfo(config = defaultConfig) {
  return {
    name: config.appName,
    env: config.env,
    wakeWord: config.wakeWord,
    sampleRate: config.sampleRate
  };
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}`) {
  const info = createAppInfo();
  console.log(`[${info.name}] initialized in ${info.env} mode (wake word: "${info.wakeWord}")`);
}
