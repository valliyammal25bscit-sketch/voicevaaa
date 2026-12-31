export const defaultConfig = {
  appName: process.env.APP_NAME || 'voicevaaa',
  env: process.env.NODE_ENV || 'development',
  logLevel: process.env.LOG_LEVEL || 'info',
  wakeWord: process.env.WAKE_WORD || 'hey voiceva',
  sampleRate: Number(process.env.AUDIO_SAMPLE_RATE || 16000)
};
