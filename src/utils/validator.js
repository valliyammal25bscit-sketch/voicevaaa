export function isNonEmptyString(value, minLength = 1) {
  return typeof value === 'string' && value.trim().length >= minLength;
}

export function normalizeText(value) {
  return String(value || '').trim().toLowerCase();
}
