// Server-only rate limiting for the /api/generate proxy.
// Lives under api/_ratelimit.ts — Vercel ignores files prefixed with "_", so this
// is a shared helper, not a routable endpoint. Never import this from client code.
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const WINDOW_SECONDS = 60;
const MAX_REQUESTS = 20;

let upstashLimiter: Ratelimit | null = null;
let warnedNoUpstash = false;
let warnedUpstashError = false;

function getUpstashLimiter(): Ratelimit | null {
  if (upstashLimiter) return upstashLimiter;
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    return null;
  }
  upstashLimiter = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(MAX_REQUESTS, `${WINDOW_SECONDS} s`),
    prefix: 'alferasa:rl',
  });
  return upstashLimiter;
}

// Per-instance fallback so there is always *some* limit even before Upstash is
// configured. Weaker than Upstash (resets on cold start, not shared across
// instances), but better than nothing.
const memoryHits = new Map<string, number[]>();

function memoryAllow(id: string): boolean {
  const now = Date.now();
  const windowMs = WINDOW_SECONDS * 1000;
  const recent = (memoryHits.get(id) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= MAX_REQUESTS) {
    memoryHits.set(id, recent);
    return false;
  }
  recent.push(now);
  memoryHits.set(id, recent);
  if (memoryHits.size > 5000) memoryHits.clear(); // crude cap to bound memory
  return true;
}

/** Returns true if the request is allowed, false if the limit is exceeded. */
export async function checkRateLimit(clientId: string): Promise<boolean> {
  const limiter = getUpstashLimiter();
  if (limiter) {
    try {
      const { success } = await limiter.limit(clientId);
      return success;
    } catch (err) {
      // Never break user requests because of a rate-limit infra issue
      // (bad credentials, network blip). Log loudly, fall back to in-memory.
      if (!warnedUpstashError) {
        console.error('[rate-limit] Upstash limit check failed; falling back to in-memory limiter. Verify UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN in Vercel env.', err);
        warnedUpstashError = true;
      }
      return memoryAllow(clientId);
    }
  }
  if (!warnedNoUpstash) {
    console.warn('[rate-limit] UPSTASH_REDIS_REST_URL/TOKEN not set — using weaker in-memory limiter.');
    warnedNoUpstash = true;
  }
  return memoryAllow(clientId);
}
