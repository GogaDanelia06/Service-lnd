const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_TRACKED = 5000;

const attempts = new Map<string, number[]>();

export function allowSubmission(visitor: string, now = Date.now()): boolean {
  const recent = (attempts.get(visitor) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return false;

  attempts.delete(visitor);
  attempts.set(visitor, [...recent, now]);

  if (attempts.size > MAX_TRACKED) {
    const oldest = attempts.keys().next().value;
    if (oldest !== undefined) attempts.delete(oldest);
  }
  return true;
}
