import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

/**
 * In-memory authentication service for Voicevaaa users.
 */
export class AuthService {
  constructor() {
    this.users = new Map();
    this.currentUser = null;
  }

  /**
   * Hash a plain-text password with a random salt.
   */
  #hashPassword(password, salt = randomBytes(16).toString('hex')) {
    const hash = scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${hash}`;
  }

  /**
   * Verify a plain-text password against a stored salt:hash string.
   */
  #verifyPassword(password, storedHash) {
    const [salt, originalHash] = storedHash.split(':');
    const derived = scryptSync(password, salt, 64);
    const original = Buffer.from(originalHash, 'hex');
    return timingSafeEqual(derived, original);
  }

  /**
   * Register a new user and sign them in automatically.
   */
  register({ username, password, confirmPassword }) {
    const cleanUsername = String(username || '').trim();
    if (!cleanUsername || cleanUsername.length < 3) {
      throw new Error('Username must be at least 3 characters.');
    }
    if (!password || password.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }
    if (password !== confirmPassword) {
      throw new Error('Passwords do not match.');
    }
    if (this.users.has(cleanUsername.toLowerCase())) {
      throw new Error('Username is already taken.');
    }

    const user = {
      username: cleanUsername,
      passwordHash: this.#hashPassword(password),
      createdAt: new Date().toISOString()
    };

    this.users.set(cleanUsername.toLowerCase(), user);
    this.currentUser = { username: user.username, createdAt: user.createdAt };
    return this.currentUser;
  }

  /**
   * Authenticate an existing user.
   */
  login({ username, password }) {
    const cleanUsername = String(username || '').trim();
    const user = this.users.get(cleanUsername.toLowerCase());
    if (!user || !password || !this.#verifyPassword(password, user.passwordHash)) {
      throw new Error('Invalid username or password.');
    }

    this.currentUser = { username: user.username, createdAt: user.createdAt };
    return this.currentUser;
  }

  /**
   * Clear the active session.
   */
  logout() {
    this.currentUser = null;
  }

  /**
   * Return the currently authenticated user, or null.
   */
  getSession() {
    return this.currentUser;
  }
}
