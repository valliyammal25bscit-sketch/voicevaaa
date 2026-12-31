export function createLogger(scope = 'voicevaaa') {
  return {
    info(message, meta) {
      return { level: 'info', scope, message, meta, timestamp: new Date().toISOString() };
    },
    error(message, meta) {
      return { level: 'error', scope, message, meta, timestamp: new Date().toISOString() };
    }
  };
}
