import { DEFAULT_VOICE_COMMANDS } from '../data/commandsData.js';
import { normalizeText } from '../utils/validator.js';
import { createLogger } from '../utils/logger.js';

export class VoiceService {
  constructor(commands = DEFAULT_VOICE_COMMANDS) {
    this.commands = commands;
    this.logger = createLogger('VoiceService');
  }

  matchCommand(transcript) {
    const clean = normalizeText(transcript);
    const match = this.commands.find((cmd) => clean.includes(cmd.trigger));
    this.logger.info('Matched voice command', { transcript: clean, found: Boolean(match) });
    return match || null;
  }
}
