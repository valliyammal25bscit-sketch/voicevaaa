export const DEFAULT_VOICE_COMMANDS = [
  { id: 'greet', trigger: 'hello', action: 'speak', response: 'Hello! How can I help you?' },
  { id: 'time', trigger: 'time', action: 'tell_time', response: 'Checking current time.' },
  { id: 'logout', trigger: 'logout', action: 'auth_logout', response: 'Signing you out.' }
];
