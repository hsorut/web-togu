// Limits wrong-password attempts per account, independent of the client IP. IP limits must stay generous because
// whole classrooms share one address; this keeps password guessing against a single account slow.
const MAX_FAILURES = 10;
const WINDOW_MS = 15 * 60 * 1000;
const failures = new Map();

const timer = setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of failures) if (entry.until <= now) failures.delete(key);
}, WINDOW_MS);
timer.unref();

const keyFor = (email) => email.trim().toLowerCase();

// Seconds until the account may try again, or 0 when it is not locked.
export function loginRetryAfter(email) {
  const entry = failures.get(keyFor(email));
  if (!entry || entry.until <= Date.now() || entry.count < MAX_FAILURES) return 0;
  return Math.ceil((entry.until - Date.now()) / 1000);
}

export function recordLoginFailure(email) {
  const key = keyFor(email);
  const now = Date.now();
  const entry = failures.get(key);
  if (entry && entry.until > now) entry.count += 1;
  else failures.set(key, { count: 1, until: now + WINDOW_MS });
}

export function clearLoginFailures(email) {
  failures.delete(keyFor(email));
}
